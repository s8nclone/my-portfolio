import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";

export interface HorizontalLoopConfig {
	repeat?: number;
	paddingRight?: number;
	speed?: number;
	draggable?: boolean;
	paused?: boolean;
	reversed?: boolean;
	center?: boolean | string;
	snap?: number | false;
	onChange?: (item: HTMLElement, index: number) => void;
}

export interface HorizontalLoopTimeline extends gsap.core.Timeline {
	next: (vars?: gsap.TweenVars) => gsap.core.Tween;
	previous: (vars?: gsap.TweenVars) => gsap.core.Tween;
	toIndex: (index: number, vars?: gsap.TweenVars) => gsap.core.Tween;
	current: () => number;
	closestIndex: (setCurrent?: boolean) => number;
	times: number[];
	draggable?: typeof Draggable.prototype;
	cleanup: () => void;
}

/**
 * Shared GSAP seamless horizontal loop helper.
 * Source: https://gsap.com/docs/v3/HelperFunctions/helpers/seamlessLoop/
 */
export function horizontalLoop(
	items: NodeListOf<HTMLElement> | HTMLElement[],
	config: HorizontalLoopConfig = {},
): HorizontalLoopTimeline {
	let timeline!: HorizontalLoopTimeline;
	const itemsArr = gsap.utils.toArray<HTMLElement>(items);

	if (!itemsArr.length) {
		const empty = gsap.timeline() as HorizontalLoopTimeline;
		empty.cleanup = () => {};
		return empty;
	}

	const ctx = gsap.context(() => {
		const onChange = config.onChange;
		let lastIndex = 0;
		const tl = gsap.timeline({
			repeat: config.repeat ?? -1,
			onUpdate: onChange
				? function () {
						const i = tl.closestIndex();
						if (lastIndex !== i) {
							lastIndex = i;
							onChange(itemsArr[i]!, i);
						}
					}
				: undefined,
			paused: config.paused ?? false,
			defaults: { ease: "none" },
			onReverseComplete: () => {
				tl.totalTime(tl.rawTime() + tl.duration() * 100);
			},
		}) as HorizontalLoopTimeline;

		const length = itemsArr.length;
		const startX = itemsArr[0]!.offsetLeft;
		const times: number[] = [];
		const widths: number[] = [];
		const spaceBefore: number[] = [];
		const xPercents: number[] = [];
		let curIndex = 0;
		let indexIsDirty = false;
		const center = config.center;
		const pixelsPerSecond = (config.speed || 1) * 100;
		const snap =
			config.snap === false
				? (v: number) => v
				: gsap.utils.snap(config.snap || 1);
		let timeOffset = 0;
		const container = (
			center === true
				? itemsArr[0]!.parentNode
				: gsap.utils.toArray<HTMLElement>(center as string)[0] ||
					itemsArr[0]!.parentNode
		) as HTMLElement;
		let totalWidth = 0;
		let timeWrap: (v: number) => number;
		let proxy: HTMLElement;

		const getTotalWidth = () =>
			itemsArr[length - 1]!.offsetLeft +
			((xPercents[length - 1] ?? 0) / 100) * (widths[length - 1] ?? 0) -
			startX +
			(spaceBefore[0] ?? 0) +
			itemsArr[length - 1]!.offsetWidth *
				(gsap.getProperty(itemsArr[length - 1]!, "scaleX") as number) +
			(parseFloat(String(config.paddingRight)) || 0);

		const populateWidths = () => {
			let b1 = container.getBoundingClientRect();
			let b2: DOMRect;
			itemsArr.forEach((el, i) => {
				widths[i] = parseFloat(gsap.getProperty(el, "width", "px") as string);
				xPercents[i] = snap(
					(parseFloat(gsap.getProperty(el, "x", "px") as string) /
						(widths[i] || 1)) *
						100 +
						(gsap.getProperty(el, "xPercent") as number),
				);
				b2 = el.getBoundingClientRect();
				spaceBefore[i] = b2.left - (i ? b1.right : b1.left);
				b1 = b2;
			});
			gsap.set(itemsArr, { xPercent: (i: number) => xPercents[i] ?? 0 });
			totalWidth = getTotalWidth();
		};

		const populateOffsets = () => {
			timeOffset = center
				? (tl.duration() * (container.offsetWidth / 2)) / totalWidth
				: 0;
			if (center) {
				times.forEach((_t, i) => {
					times[i] = timeWrap(
						(tl.labels["label" + i] ?? 0) +
							(tl.duration() * (widths[i] ?? 0)) / 2 / totalWidth -
							timeOffset,
					);
				});
			}
		};

		const getClosest = (values: number[], value: number, wrap: number) => {
			let i = values.length;
			let closest = 1e10;
			let index = 0;
			let d: number;
			while (i--) {
				d = Math.abs((values[i] ?? 0) - value);
				if (d > wrap / 2) d = wrap - d;
				if (d < closest) {
					closest = d;
					index = i;
				}
			}
			return index;
		};

		const populateTimeline = () => {
			tl.clear();
			for (let i = 0; i < length; i++) {
				const item = itemsArr[i]!;
				const curX = ((xPercents[i] ?? 0) / 100) * (widths[i] ?? 0);
				const distanceToStart =
					item.offsetLeft + curX - startX + (spaceBefore[0] ?? 0);
				const distanceToLoop =
					distanceToStart +
					(widths[i] ?? 0) * (gsap.getProperty(item, "scaleX") as number);
				tl.to(
					item,
					{
						xPercent: snap(((curX - distanceToLoop) / (widths[i] || 1)) * 100),
						duration: distanceToLoop / pixelsPerSecond,
					},
					0,
				)
					.fromTo(
						item,
						{
							xPercent: snap(
								((curX - distanceToLoop + totalWidth) / (widths[i] || 1)) * 100,
							),
						},
						{
							xPercent: xPercents[i] ?? 0,
							duration:
								(curX - distanceToLoop + totalWidth - curX) / pixelsPerSecond,
							immediateRender: false,
						},
						distanceToLoop / pixelsPerSecond,
					)
					.add("label" + i, distanceToStart / pixelsPerSecond);
				times[i] = distanceToStart / pixelsPerSecond;
			}
			timeWrap = gsap.utils.wrap(0, tl.duration());
		};

		const refresh = (deep?: boolean) => {
			const progress = tl.progress();
			tl.progress(0, true);
			populateWidths();
			if (deep) populateTimeline();
			populateOffsets();
			if (deep && tl.draggable && tl.paused()) {
				tl.time(times[curIndex] ?? 0, true);
			} else {
				tl.progress(progress, true);
			}
		};

		const onResize = () => refresh(true);

		gsap.set(itemsArr, { x: 0 });
		populateWidths();
		populateTimeline();
		populateOffsets();
		window.addEventListener("resize", onResize);

		const toIndex = (index: number, vars?: gsap.TweenVars) => {
			vars = vars || {};
			if (Math.abs(index - curIndex) > length / 2) {
				index += index > curIndex ? -length : length;
			}
			const newIndex = gsap.utils.wrap(0, length, index);
			let time: number = times[newIndex] ?? 0;
			if (time > tl.time() !== index > curIndex && index !== curIndex) {
				time += tl.duration() * (index > curIndex ? 1 : -1);
			}
			if (time < 0 || time > tl.duration()) {
				(vars as gsap.TweenVars & { modifiers?: object }).modifiers = {
					time: timeWrap,
				};
			}
			curIndex = newIndex;
			vars.overwrite = true;
			if (proxy) gsap.killTweensOf(proxy);
			return vars.duration === 0
				? tl.time(timeWrap(time))
				: tl.tweenTo(time, vars);
		};

		tl.toIndex = (index, vars) => toIndex(index, vars) as gsap.core.Tween;
		tl.closestIndex = (setCurrent?: boolean) => {
			const index = getClosest(times, tl.time(), tl.duration());
			if (setCurrent) {
				curIndex = index;
				indexIsDirty = false;
			}
			return index;
		};
		tl.current = () => (indexIsDirty ? tl.closestIndex(true) : curIndex);
		tl.next = (vars) => toIndex(tl.current() + 1, vars) as gsap.core.Tween;
		tl.previous = (vars) => toIndex(tl.current() - 1, vars) as gsap.core.Tween;
		tl.times = times;
		tl.progress(1, true).progress(0, true);

		if (config.reversed) {
			tl.vars.onReverseComplete?.();
			tl.reverse();
		}

		if (config.draggable && typeof Draggable === "function") {
			proxy = document.createElement("div");
			let startProgress: number;
			let ratio: number;
			let lastSnap: number;
			let initChangeX: number;
			let wasPlaying: boolean;
			const wrap = gsap.utils.wrap(0, 1);
			const align = function (this: typeof Draggable.prototype): void {
				tl.progress(wrap(startProgress + (this.startX - this.x) * ratio));
			};
			const syncIndex = () => tl.closestIndex(true);

			const [draggable] = Draggable.create(proxy, {
				trigger: itemsArr[0]!.parentNode as HTMLElement,
				type: "x",
				onPressInit() {
					const x = this.x;
					gsap.killTweensOf(tl);
					wasPlaying = !tl.paused();
					tl.pause();
					startProgress = tl.progress();
					refresh();
					ratio = 1 / totalWidth;
					initChangeX = startProgress / -ratio - x;
					gsap.set(proxy, { x: startProgress / -ratio });
				},
				onDrag: align,
				onThrowUpdate: align,
				overshootTolerance: 0,
				inertia: true,
				snap(value: number) {
					if (Math.abs(startProgress / -ratio - this.x) < 10) {
						return lastSnap + initChangeX;
					}
					const time = -(value * ratio) * tl.duration();
					const wrappedTime = timeWrap(time);
					const snapTime =
						times[getClosest(times, wrappedTime, tl.duration())] ?? 0;
					let dif = snapTime - wrappedTime;
					if (Math.abs(dif) > tl.duration() / 2) {
						dif += dif < 0 ? tl.duration() : -tl.duration();
					}
					lastSnap = (time + dif) / tl.duration() / -ratio;
					return lastSnap;
				},
				onRelease() {
					syncIndex();
					if (this.isThrowing) indexIsDirty = true;
				},
				onThrowComplete: () => {
					syncIndex();
					if (wasPlaying) tl.play();
				},
			});
			tl.draggable = draggable;
		}

		tl.closestIndex(true);
		lastIndex = curIndex;
		if (onChange) onChange(itemsArr[curIndex]!, curIndex);
		tl.cleanup = () => {
			window.removeEventListener("resize", onResize);
			tl.kill();
			ctx.revert();
		};
		timeline = tl;
	});

	return timeline;
}
