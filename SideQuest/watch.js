// The watch on every SideQuest page: it draws the watch face and its heartbeat. watch.css has the looks.
// Its rules, timings and shapes come from SideQuestRules.js, which the SideQuest build makes from the watch app's own code.
window.sideQuestFace = (function () {
    const rules = window["SideQuest:rules"].com.icvisions.sidequest.web;
    const START_TASKS = ["Wrap presents", "Water the plants"];
    const FIRST_BEAT_MILLISECONDS = 1700;
    // Mirrors PulseSpeed.kt and PulseDefaults.kt until SideQuestRules.js exports them.
    const pulseSpeed = {
        intervals: [1800, 900, 600, 300, 60, 30, 15, 10, 5, 3],
        seconds: rules.timings.pulseSeconds,
        // Browser vibration starts with a buzz. Zero leads into the pause, and shorter stands in for softer.
        pattern: [0, 50, 100, 160, 80],
        place(seconds) {
            return this.intervals.indexOf(seconds) / (this.intervals.length - 1);
        },
        secondsAt(place) {
            return this.intervals[Math.round(place * (this.intervals.length - 1))];
        },
        step(faster) {
            const index = this.intervals.indexOf(this.seconds) + (faster ? 1 : -1);
            return this.intervals[index] ?? this.seconds;
        },
        intervalText() {
            if (this.seconds < 60) return `Every ${this.seconds} seconds`;
            return this.seconds === 60 ? "Every 1 minute" : `Every ${this.seconds / 60} minutes`;
        }
    };

    let pulseTimer = 0;
    let lastBeat = null;
    let traceTimer = 0;

    function createStartStack() {
        const stack = new rules.WebStack(START_TASKS);
        stack.setPulse(true);
        return stack;
    }

    /* The main screen. actions holds what each button does: add, insert, list, finish, delete, takeBack and togglePulse */

    function drawMain(screen, stack, wayBack, actions) {
        const bottom = createElement("div", "bottom");
        bottom.append(createButton("add", "Add", actions.add), createButton("insert", "Insert", actions.insert));
        screen.replaceChildren(createTaskPanel(stack, actions), createMiddle(stack, wayBack, actions), bottom, createClock());
        fitText(screen.querySelector(".name"), 34, 18);
    }

    function createElement(tagName, className, text) {
        const element = document.createElement(tagName);
        element.className = className;
        if (text) element.textContent = text;
        return element;
    }

    function createButton(className, text, onClick) {
        const button = createElement("button", className, text);
        button.type = "button";
        if (onClick) button.addEventListener("click", onClick);
        return button;
    }

    // Rotating each character around the face keeps the mirror independent of SVG IDs.
    function updateClock(clock) {
        const now = new Date();
        const time = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, "0")}`;
        clock.replaceChildren(...[...time].map((digit, index) => {
            const span = createElement("span", "", digit);
            span.style.transform = `rotate(${(index - (time.length - 1) / 2) * 4.7}deg)`;
            return span;
        }));
    }

    function createClock() {
        const clock = createElement("time", "clock");
        updateClock(clock);
        return clock;
    }

    function tick() {
        document.querySelectorAll(".clock").forEach(updateClock);
        setTimeout(tick, 60000 - Date.now() % 60000);
    }

    function addFrame(screen, back) {
        screen.append(createClock(), createButton("back", "Back", back));
    }

    // Measure rendered lines with the browser's actual font before clipping long tasks.
    function fitText(label, size, minimum) {
        label.style.fontSize = size + "px";
        // Glyphs can extend a few pixels below their line box without adding another line.
        while (size > minimum && label.scrollHeight > label.clientHeight + size * 0.15) label.style.fontSize = --size + "px";
    }

    function createTaskPanel(stack, actions) {
        const tasks = stack.tasks;
        if (tasks.length === 0) {
            const emptyPanel = createButton("task empty", "", actions.add);
            emptyPanel.append(createElement("span", "name", "No tasks"));
            return emptyPanel;
        }

        const panel = createButton("task", "", actions.list);
        if (stack.isPulsing) panel.append(createHeartbeat());
        panel.append(createElement("span", "name", tasks[0]));
        return panel;
    }

    function createHeartbeat(bare = false) {
        const heartbeat = createElement("span", "heartbeat");
        const size = bare ? [220, 56] : [440, 227];
        const path = rules.heartbeatPath(...size);
        // SVG and CSS offset-path share the same curve so the dot follows the trace.
        heartbeat.innerHTML = `<svg viewBox="0 0 ${size.join(" ")}" aria-hidden="true">
            ${bare ? "" : `<path d="${path}"/>`}<path class="trace" pathLength="1" d="${path}"/><circle class="dot" r="7" style="offset-path: path('${path}')"/></svg>`;
        return heartbeat;
    }

    // Three buttons: the heart, Done and the X. Right after adding, Done and the X join into Cancel. After finishing, an undo arrow takes the heart's place. Nothing ever moves
    function createMiddle(stack, wayBack, actions) {
        const middle = createElement("div", "middle");
        if (stack.tasks.length === 0) middle.append(...(wayBack ? [createWayBackButton(wayBack, actions)] : []));
        else if (wayBack === "Cancel") middle.append(createPulseButton(stack, actions), createWayBackButton(wayBack, actions));
        else middle.append(wayBack ? createUndoArrow(wayBack, actions) : createPulseButton(stack, actions), createButton("done", "Done", actions.finish), createDeleteButton(actions));
        return middle;
    }

    function createWayBackButton(wayBack, actions) {
        return createButton(wayBack.toLowerCase(), wayBack, actions.takeBack);
    }

    function createUndoArrow(wayBack, actions) {
        const button = createWayBackButton(wayBack, actions);
        button.classList.add("arrow");
        button.setAttribute("aria-label", wayBack);
        button.innerHTML = createSymbol(rules.undoViewSize, rules.undoPath);
        return button;
    }

    function createSymbol(viewSize, path) {
        return `<svg viewBox="0 0 ${viewSize} ${viewSize}" aria-hidden="true"><path d="${path}"/></svg>`;
    }

    function createDeleteButton(actions) {
        const button = createButton("delete", "", actions.delete);
        button.setAttribute("aria-label", "Delete without marking it done");
        return button;
    }

    function createPulseButton(stack, actions) {
        const button = createButton("pulse", "", actions.togglePulse);
        button.setAttribute("aria-label", "Pulse");
        button.setAttribute("aria-pressed", stack.isPulseOn);
        button.innerHTML = createSymbol(rules.heartViewSize, rules.heartPath);
        return button;
    }

    /* SpeedDial.kt includes the 4 dp panel margin on each side of the visible face. */
    function dialGeometry() {
        const center = 112;
        const radius = center - 27;
        const buttonY = center - 36 - 8 - 20;
        const buttonAngle = Math.asin(buttonY / radius);
        const clearance = 2 * Math.asin((20 + 8) / (2 * radius));
        const sweep = Math.PI + 2 * (buttonAngle - clearance);
        const point = place => {
            const angle = (place - 0.5) * sweep;
            return [radius * Math.sin(angle), -radius * Math.cos(angle)];
        };
        const arc = place => `M${point(0)} A${radius} ${radius} 0 ${place * sweep > Math.PI ? 1 : 0} 1 ${point(place)}`;
        return { point, arc, sweep, buttonY, buttonX: radius * Math.cos(buttonAngle), half: center - 4 };
    }

    const geometry = dialGeometry();

    function createDial(select) {
        const { arc, half } = geometry;
        const dial = createElement("div", "dial");
        dial.tabIndex = 0;
        dial.setAttribute("role", "slider");
        dial.setAttribute("aria-label", "Pulse speed");
        dial.setAttribute("aria-valuemin", 1);
        dial.setAttribute("aria-valuemax", pulseSpeed.intervals.length);
        dial.innerHTML = `<svg viewBox="${-half} ${-half} ${half * 2} ${half * 2}" aria-hidden="true">
            <path d="${arc(1)}"/><path class="speedArc"/><circle r="8"/></svg>`;
        dial.append(createHeartbeat(true), createElement("span", "speedTitle", "Pulse speed"), createElement("span", "interval"));
        updateDial(dial);
        followDial(dial, select);
        const step = faster => select(pulseSpeed.step(faster));
        dial.addEventListener("keydown", event => {
            if (!["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown"].includes(event.key)) return;
            event.preventDefault();
            step(event.key === "ArrowRight" || event.key === "ArrowUp");
        });
        return [dial, stepButton(false, step), stepButton(true, step)];
    }

    function updateDial(dial) {
        const place = pulseSpeed.place(pulseSpeed.seconds);
        const [x, y] = geometry.point(place);
        dial.querySelector(".speedArc").setAttribute("d", geometry.arc(place));
        const thumb = dial.querySelector("circle");
        thumb.setAttribute("cx", x);
        thumb.setAttribute("cy", y);
        dial.querySelector(".interval").textContent = pulseSpeed.intervalText();
        dial.setAttribute("aria-valuenow", pulseSpeed.intervals.indexOf(pulseSpeed.seconds) + 1);
        dial.setAttribute("aria-valuetext", pulseSpeed.intervalText());
    }

    function stepButton(faster, step) {
        const { buttonX, buttonY, half } = geometry;
        const button = createButton(faster ? "faster" : "slower", faster ? "+" : "−", () => step(faster));
        button.setAttribute("aria-label", faster ? "Faster" : "Slower");
        button.style.left = 50 + (faster ? 1 : -1) * buttonX * 50 / half + "%";
        button.style.top = 50 + buttonY * 50 / half + "%";
        return button;
    }

    function followDial(dial, select) {
        const { point, sweep, half } = geometry;
        let pointer = null;
        function follow(event) {
            const box = dial.getBoundingClientRect();
            const x = ((event.clientX - box.left) * 2 / box.width - 1) * half;
            const y = ((event.clientY - box.top) * 2 / box.height - 1) * half;
            const place = Math.max(0, Math.min(1, 0.5 + Math.atan2(x, -y) / sweep));
            if (event.type === "pointerdown") {
                const [nearX, nearY] = point(place);
                if (Math.hypot(x - nearX, y - nearY) > 16) return;
                // Capture keeps the dial turning even when the finger strays off the track.
                dial.setPointerCapture(event.pointerId);
                pointer = event.pointerId;
            }
            select(pulseSpeed.secondsAt(place));
        }

        dial.addEventListener("pointerdown", event => { if (event.button === 0) follow(event); });
        dial.addEventListener("pointermove", event => { if (pointer === event.pointerId) follow(event); });
        dial.addEventListener("lostpointercapture", () => { pointer = null; });
    }

    /* Pulse timing stays independent of screen redraws. */

    function stopPulse() {
        clearTimeout(pulseTimer);
        lastBeat = null;
    }

    function startPulse(beat, delay = 0) {
        if (lastBeat !== null) return;
        lastBeat = Date.now();
        pulseTimer = setTimeout(() => pulse(beat), delay);
    }

    function pulse(beat) {
        lastBeat = Date.now();
        beat();
        pulseTimer = setTimeout(() => pulse(beat), pulseSpeed.seconds * 1000);
    }

    function changeSpeed(seconds, beat) {
        if (seconds === pulseSpeed.seconds) return;
        pulseSpeed.seconds = seconds;
        if (lastBeat === null) return;
        clearTimeout(pulseTimer);
        const remaining = seconds * 1000 - (Date.now() - lastBeat);
        if (remaining <= 0) pulse(beat);
        else pulseTimer = setTimeout(() => pulse(beat), remaining);
    }

    function resetPulse() {
        stopPulse();
        pulseSpeed.seconds = rules.timings.pulseSeconds;
        stopAnimations("beat", "buzz");
    }

    function traceHeartbeat() {
        restartAnimation("beat");
        clearTimeout(traceTimer);
        traceTimer = setTimeout(() => stopAnimations("beat", "buzz"), rules.timings.heartbeatMilliseconds);
    }

    function restartAnimation(className) {
        stopAnimations(className);
        document.querySelectorAll(".case").forEach(watchCase => {
            void watchCase.offsetWidth;   // Restarts the animation
            watchCase.classList.add(className);
        });
    }

    function stopAnimations(...classNames) {
        document.querySelectorAll(".case").forEach(watchCase => watchCase.classList.remove(...classNames));
    }

    // A watch to look at: the opening screen with its heartbeat, and buttons that do nothing
    function showStill(screen) {
        const stack = createStartStack();
        drawMain(screen, stack, null, {});
        startPulse(traceHeartbeat, FIRST_BEAT_MILLISECONDS);
    }

    tick();
    rules.setLook((name, value) => document.documentElement.style.setProperty(name, value));   // watch.css draws with these
    document.querySelectorAll(".screen[data-still]").forEach(showStill);
    return { rules, createStartStack, drawMain, createMiddle, createElement, createButton, addFrame, fitText, createDial, updateDial,
        pulseSpeed, startPulse, stopPulse, resetPulse, changeSpeed, FIRST_BEAT_MILLISECONDS, traceHeartbeat, restartAnimation };
})();
