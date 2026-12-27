// The watch's list of everything that's waiting, where a task can be dragged to another place. watch.css has the looks.
window.sideQuestList = (function () {
    const { createElement } = window.sideQuestFace;
    const HOLD_MILLISECONDS = 400;
    const HOLD_SLACK = 8;       // A finger may wobble this far and still be holding
    const EDGE = 36;            // Dragging this close to the top or bottom scrolls the list
    const SCROLL_STEP = 3;
    const PLACE_NAMES = ["Now", "Next"];

    function drawList(screen, stack, actions) {
        const list = createElement("div", "stack");
        list.append(
            createElement("b", "", `${stack.tasks.length} ${stack.tasks.length === 1 ? "task" : "tasks"}`),
            ...stack.tasks.map((task, place) => createItem(task, place, actions)));
        makeDraggable(list, actions);
        screen.replaceChildren(list);
        decorateList(screen, list);
    }

    function decorateList(screen, list) {
        const items = findItems(list);
        const indicator = createElement("div", "scrollArc");
        // A short SVG arc tracks the scroll position without taking space from the cards.
        indicator.innerHTML = `<svg viewBox="0 0 268 268" aria-hidden="true">
            <path d="M261 104 A131 131 0 0 1 261 164" pathLength="100"/>
            <path d="M261 104 A131 131 0 0 1 261 164" pathLength="100"/></svg>`;
        screen.append(indicator);
        const thumb = indicator.querySelector("path:last-child");
        function update() {
            const height = list.clientHeight;
            const range = list.scrollHeight - height;
            indicator.hidden = range <= 0;
            if (range > 0) {
                const length = Math.max(12, 100 * height / list.scrollHeight);
                thumb.style.strokeDasharray = length + " 100";
                thumb.style.strokeDashoffset = -(100 - length) * list.scrollTop / range;
            }
            items.forEach(item => {
                const center = item.offsetTop + item.offsetHeight / 2 - list.scrollTop;
                const edge = Math.max(0, Math.abs(center / height - 0.5) - 0.25);
                item.style.scale = 1 - Math.min(0.25, edge * 0.7);
                item.style.opacity = 1 - Math.min(0.6, edge * 1.6);
            });
        }
        list.addEventListener("scroll", update);
        update();
    }

    function createItem(task, place, actions) {
        const item = createElement("div", "item");
        const words = createElement("span", "words", task);
        words.prepend(createElement("small", "", namePlace(place)));
        item.append(words);
        item.tabIndex = 0;
        item.setAttribute("aria-label", `${task}. Use the up and down arrow keys to reorder`);
        item.addEventListener("keydown", event => {
            const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
            if (!step) return;
            event.preventDefault();
            actions.move(place, place + step, true);
        });
        return item;
    }

    function namePlace(place) {
        return PLACE_NAMES[place] || "";
    }

    function findItems(list) {
        return [...list.querySelectorAll(".item")];
    }

    /* A lifted task: it follows the finger, and the others make room */

    function lift(list, from) {
        const items = findItems(list);
        const heldItem = items[from];
        const others = items.filter(item => item !== heldItem);
        const room = measureRoom(heldItem);
        let place = from;
        heldItem.classList.add("held");

        // How far an item moves to make room for the held one
        const findShift = (item, atPlace) => {
            const index = items.indexOf(item);
            if (index > from && index <= atPlace) return -room;
            if (index < from && index >= atPlace) return room;
            return 0;
        };

        const makeRoom = newPlace => {
            place = newPlace;
            others.forEach(item => { item.style.transform = `translateY(${findShift(item, place)}px)`; });
            const newOrder = [...others.slice(0, place), heldItem, ...others.slice(place)];
            newOrder.forEach((item, index) => { item.querySelector("small").textContent = namePlace(index); });
        };

        return {
            get place() { return place; },
            get lastPlace() { return others.length; },
            slideBy: distance => { heldItem.style.transform = `translateY(${distance}px)`; },
            // It lands after every task whose center is above the finger
            passFinger: fingerTop => {
                const newPlace = others.filter(item => item.offsetTop + item.offsetHeight / 2 + findShift(item, place) < fingerTop).length;
                if (newPlace !== place) makeRoom(newPlace);
            },
            makeRoom,
            // The distance from where it was to an open place
            measureTo: atPlace => others.reduce((distance, item) => distance - Math.sign(findShift(item, atPlace)) * measureRoom(item), 0)
        };
    }

    function measureRoom(item) {
        return item.offsetHeight + parseFloat(getComputedStyle(item).marginTop);
    }

    /* Holding still first tells a drag from a scroll */

    function makeDraggable(list, actions) {
        let drag = null;        // { lifted, from, pointerId, startTop, pointerY }
        let holdTimer = 0;
        let holdStart = null;

        const findTop = pointerY => {
            const box = list.getBoundingClientRect();
            return (pointerY - box.top) * list.offsetHeight / box.height + list.scrollTop;
        };

        const start = (from, pointerId, pointerY) => {
            drag = { lifted: lift(list, from), from, pointerId, startTop: findTop(pointerY), pointerY, liftedAt: pointerY };
            // Scroll once per animation frame while the finger stays near an edge.
            requestAnimationFrame(scrollAtEdge);
        };

        const follow = () => {
            const fingerTop = findTop(drag.pointerY);
            drag.lifted.slideBy(fingerTop - drag.startTop);
            drag.lifted.passFinger(fingerTop);
        };

        const scrollAtEdge = () => {
            if (!drag || !list.isConnected) return;
            const fromListTop = findTop(drag.pointerY) - list.scrollTop;
            const { place, lastPlace } = drag.lifted;
            const step = fromListTop < EDGE && place > 0 ? -SCROLL_STEP : fromListTop > list.offsetHeight - EDGE && place < lastPlace ? SCROLL_STEP : 0;
            if (step * (drag.pointerY - drag.liftedAt) > 0) {
                list.scrollTop += step;
                follow();
            }
            requestAnimationFrame(scrollAtEdge);
        };

        const cancelHold = () => {
            clearTimeout(holdTimer);
            holdStart = null;
        };

        const finish = isDropped => {
            cancelHold();
            if (!drag) return;
            const { from, lifted } = drag;
            drag = null;
            actions.move(from, isDropped ? lifted.place : from);
        };

        list.addEventListener("pointerdown", event => {
            const from = findItems(list).indexOf(event.target.closest(".item"));
            if (from < 0 || drag || holdStart || event.button !== 0) return;
            // Keep a mouse release outside the list from leaving a pending hold behind.
            list.setPointerCapture(event.pointerId);
            holdStart = { x: event.clientX, y: event.clientY };
            clearTimeout(holdTimer);
            holdTimer = setTimeout(() => start(from, event.pointerId, holdStart.y), HOLD_MILLISECONDS);
        });
        list.addEventListener("pointermove", event => {
            if (drag?.pointerId === event.pointerId) {
                drag.pointerY = event.clientY;
                follow();
            } else if (holdStart && Math.hypot(event.clientX - holdStart.x, event.clientY - holdStart.y) > HOLD_SLACK) cancelHold();
        });
        list.addEventListener("pointerup", () => finish(true));
        list.addEventListener("pointercancel", () => finish(false));
        list.addEventListener("lostpointercapture", () => finish(false));
        list.addEventListener("wheel", event => { if (drag) event.preventDefault(); }, { passive: false });
        // A non-passive touch listener can keep the page still during a drag.
        list.addEventListener("touchmove", event => { if (drag) event.preventDefault(); }, { passive: false });
        list.addEventListener("contextmenu", event => event.preventDefault());
    }

    return { drawList, lift };
})();
