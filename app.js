// VenueFlow AI Simulation Logic

const STADIUM_STATE = {
    gateB: { wait: 1, max: 5 },
    stand1: { wait: 6, max: 25 },
    stand3: { wait: 0, max: 15 },
    restroomS: { wait: 2, max: 10 }
};

let simulationTime = 0;

function log(message, type = '') {
    const list = document.getElementById('log-list');
    const li = document.createElement('li');
    li.innerHTML = `[${simulationTime}s] ${message}`;
    if (type) li.className = `log-${type}`;
    list.prepend(li); // add to top
}

function pushMobileNotification(title, message, type = 'default', buttonText = null) {
    const area = document.getElementById('mobile-notifications');
    const notif = document.createElement('div');
    notif.className = `notification ${type}`;

    let btnHtml = buttonText ? `<button class="btn" onclick="acceptOffer(this)">${buttonText}</button>` : '';

    let icon = '✨';
    if (type === 'alert') icon = '⚠️';
    if (type === 'offer') icon = '🎟️';

    notif.innerHTML = `
        <div class="notif-header">
            <strong>${icon} ${title}</strong>
        </div>
        <div class="notif-body">${message}</div>
        ${btnHtml}
    `;
    area.prepend(notif);
}

window.acceptOffer = function (btn) {
    btn.innerHTML = "QR Code Generated ✓";
    btn.style.background = "#00FF88";
    btn.style.borderColor = "#00FF88";
    btn.style.color = "#000";
    btn.disabled = true;
    log(`[Concierge Agent] Fan accepted offer. Rerouting to Stand 3.`, 'success');
}

function updateNodeUI(id, waitTime, thresholdYellow, thresholdRed) {
    const node = document.getElementById(`node-${id}`);
    node.querySelector('.wait-time').innerText = `${waitTime}m wait`;

    node.classList.remove('green', 'yellow', 'red');
    if (waitTime >= thresholdRed) {
        node.classList.add('red');
    } else if (waitTime >= thresholdYellow) {
        node.classList.add('yellow');
    } else {
        node.classList.add('green');
    }
}

// Tick loop (Simulation Loop)
setInterval(() => {
    simulationTime += 2;

    // Phase 1: Sudden Bottleneck at Stand 1
    if (simulationTime === 6) {
        log('[CV Edge Node 4] Detected sudden footfall surge at Stand 1.', 'alert');
        STADIUM_STATE.stand1.wait = 18;
        updateNodeUI('stand-1', STADIUM_STATE.stand1.wait, 8, 15);
    }

    // Phase 2: Incentive Engine activation
    if (simulationTime === 10) {
        log('[Operational MAS] Bottleneck confirmed at Stand 1. Triggering Incentive Engine.', 'offer');
    }

    if (simulationTime === 14) {
        log('[Incentive Engine] Located idle asset: Stand 3 (0m wait). Generating 50% discount yield payload.', 'offer');
        STADIUM_STATE.stand3.wait = 1;
        updateNodeUI('stand-3', STADIUM_STATE.stand3.wait, 8, 15);
    }

    // Phase 3: Push to Fan
    if (simulationTime === 18) {
        log('[Concierge Agent] Pushing targeted routing offer to Sarah.', 'offer');
        pushMobileNotification(
            "Skip the Line",
            "Stand 1 is experiencing heavy traffic. Want 50% off Loaded Nachos at Stand 3? It's a 1-minute walk and zero wait.",
            "offer",
            "Claim 50% Off & Reroute"
        );
    }

    // Phase 4: Secondary Scenario - Entry Gate 
    if (simulationTime === 32) {
        log('[CV Edge Node 1] Detected tailgating group arriving at Gate B.', 'alert');
        STADIUM_STATE.gateB.wait = 25;
        updateNodeUI('gate-b', STADIUM_STATE.gateB.wait, 5, 12);
    }

    if (simulationTime === 36) {
        pushMobileNotification(
            "Gate Delay Detected",
            "Gate B is currently congested. Please proceed to Gate C for instant entry.",
            "alert"
        );
        log('[Concierge Agent] Sent proactive routing alert for Gate B.', 'success');
    }

}, 2000);
