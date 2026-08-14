window.__ModuleLoader__.load({
	id: "@dsh-local/dsh-pet",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

		const NS = "pet";
		const PET_ID = "dsh-pet-root";
		const PANEL_ID = "dsh-pet-panel";
		const STORAGE_KEY = "dsh-pet:settings";

		// ---------- styles ----------
		const CSS = [
			"." + PET_ID + "{position:fixed;z-index:2147483000;cursor:pointer;user-select:none;filter:drop-shadow(0 8px 16px rgba(0,0,0,.28));touch-action:none}",
			"." + PET_ID + " img{width:100%;display:block;pointer-events:none}",
			"." + PET_ID + "-sheet{width:100%;aspect-ratio:200/284;height:auto;background-repeat:no-repeat}",
			"." + PET_ID + "-idle{animation:dshPetIdle 4.2s ease-in-out infinite;transform-origin:50% 100%}",
			"." + PET_ID + "-think{animation:dshPetThink 2.6s ease-in-out infinite;transform-origin:50% 100%}",
			"." + PET_ID + "-work{animation:dshPetWork .5s ease-in-out infinite;transform-origin:50% 100%}",
			"." + PET_ID + "-jump{animation:dshPetJump .7s ease;transform-origin:50% 100%}",
			"." + PET_ID + "-bubble{position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);background:#fff;border:1px solid rgba(0,0,0,.12);border-radius:12px;padding:6px 10px;font-size:12px;line-height:1.5;color:#333;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,.15);opacity:0;pointer-events:none;transition:opacity .15s;max-width:260px;z-index:1}",
			"body[data-ds-dark-theme] ." + PET_ID + "-bubble{background:#2a2a2c;color:#eee;border-color:rgba(255,255,255,.15)}",
			"." + PET_ID + "-show ." + PET_ID + "-bubble{opacity:1}",
			"@keyframes dshPetIdle{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-8px) rotate(-1.2deg)}}",
			"@keyframes dshPetThink{0%,100%{transform:translateY(0) rotate(0deg)}25%{transform:translateY(-4px) rotate(-6deg)}75%{transform:translateY(-4px) rotate(6deg)}}",
			"@keyframes dshPetWork{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}",
			"@keyframes dshPetJump{0%{transform:translateY(0)}30%{transform:translateY(-36px) rotate(-3deg)}60%{transform:translateY(0) rotate(2deg)}100%{transform:translateY(0)}}",
			"." + PANEL_ID + "{position:fixed;z-index:2147483001;background:#fff;border:1px solid rgba(0,0,0,.14);border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.22);padding:14px 16px;font-size:12px;color:#333;width:290px;max-height:78vh;overflow:auto;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',sans-serif}",
			"body[data-ds-dark-theme] ." + PANEL_ID + "{background:#2a2a2c;color:#eee;border-color:rgba(255,255,255,.16)}",
			"." + PANEL_ID + " h3{margin:0 0 10px;font-size:13px;font-weight:600}",
			"." + PANEL_ID + " .dshPetRow{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:7px 0}",
			"." + PANEL_ID + " .dshPetRow label{flex:0 0 64px;opacity:.85}",
			"." + PANEL_ID + " .dshPetRow input[type=number],." + PANEL_ID + " .dshPetRow input[type=text],." + PANEL_ID + " .dshPetRow select{flex:1;min-width:0;box-sizing:border-box;padding:3px 6px;border:1px solid rgba(0,0,0,.18);border-radius:6px;font-size:12px;background:#fff;color:#333}",
			"body[data-ds-dark-theme] ." + PANEL_ID + " input,body[data-ds-dark-theme] ." + PANEL_ID + " select{background:#3a3a3c;color:#eee;border-color:rgba(255,255,255,.2)}",
			"." + PANEL_ID + " textarea{width:100%;box-sizing:border-box;height:64px;margin-top:4px;padding:6px;border:1px solid rgba(0,0,0,.18);border-radius:6px;font-size:12px;resize:vertical;background:#fff;color:#333;font-family:inherit}",
			"body[data-ds-dark-theme] ." + PANEL_ID + " textarea{background:#3a3a3c;color:#eee;border-color:rgba(255,255,255,.2)}",
			"." + PANEL_ID + " .dshPetHint{opacity:.55;font-size:11px;margin-top:2px}",
			"." + PANEL_ID + " .dshPetSec{margin-top:12px;padding-top:10px;border-top:1px solid rgba(0,0,0,.08)}",
			"body[data-ds-dark-theme] ." + PANEL_ID + " .dshPetSec{border-top-color:rgba(255,255,255,.1)}",
			"." + PANEL_ID + " .dshPetFoot{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}",
			"." + PANEL_ID + " .dshPetFoot button{padding:4px 12px;border:1px solid rgba(0,0,0,.2);border-radius:6px;background:transparent;cursor:pointer;font-size:12px;color:inherit}",
			"." + PANEL_ID + " .dshPetFoot button.dshPetOk{background:#3b82f6;border-color:#3b82f6;color:#fff}",
			"." + PET_ID + "-pomo{position:absolute;bottom:-30px;left:50%;transform:translateX(-50%);background:linear-gradient(180deg,#ff8a50,#f25c2a);color:#fff;border-radius:10px;padding:2px 9px;font-size:11px;font-weight:600;white-space:nowrap;pointer-events:none;box-shadow:0 2px 8px rgba(0,0,0,.25);z-index:2}",
			"." + PET_ID + "-note{position:absolute;right:calc(100% + 14px);top:50%;transform:translateY(-50%);background-color:#fffdf2;background-image:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D'http://www.w3.org/2000/svg'%20viewBox%3D'0%200%2028%2028'%3E%3Cpath%20d%3D'M6%2021c-3.2%200-4.8-2.1-4.1-4.3.4-1.2%201.6-2%202.9-1.9.3-2%202.3-3.5%204.4-3.2%201-.7%202.7-.5%203.7.4%202.2-.2%204%201.4%203.8%203.3.4-.2.8-.4%201.2-.4%201.8%200%203.1%201.4%203.1%203.2%200%201.8-1.3%203.2-3.1%203.2H6z'%20fill%3D'%232e7d4f'/%3E%3Cpath%20d%3D'M10.5%2017.5c-1.4%200-2.3-.9-2.1-1.9.2-.8%201-1.3%201.9-1.2.2-1.4%201.4-2.3%202.8-2.2.5-.4%201.4-.3%202%20.2%201.2-.2%202.1.7%202%201.8'%20stroke%3D'%232e7d4f'%20stroke-width%3D'1.6'%20fill%3D'none'%20stroke-linecap%3D'round'/%3E%3C/svg%3E\");background-size:22px 22px;background-position:7px 7px,calc(100% - 7px) 7px,7px calc(100% - 7px),calc(100% - 7px) calc(100% - 7px);background-repeat:no-repeat;border:3px solid #2e7d4f;border-radius:8px;padding:12px 22px 11px;font-size:13px;font-family:\"STKaiti\",\"KaiTi\",\"FZXiaoZhuanTi\",\"PingFang SC\",serif;color:#1d5c3a;letter-spacing:3px;max-width:220px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 3px 12px rgba(0,0,0,.25),0 0 0 1px #fffdf2,0 0 0 4px #2e7d4f,inset 0 0 0 1px rgba(46,125,79,.35);pointer-events:none;z-index:2;opacity:0;transition:opacity .2s}",
			"." + PET_ID + "-note::before{content:\"\";display:block;height:4px;margin:-11px -20px 7px;background:repeating-linear-gradient(90deg,#2e7d4f 0 7px,#fffdf2 7px 13px)}",
			"." + PET_ID + "-note::after{content:\"\";position:absolute;top:-5px;left:50%;margin-left:-6px;width:12px;height:5px;background:#2e7d4f;border-radius:0 0 6px 6px;box-shadow:0 1px 2px rgba(0,0,0,.35)}"
		].join("");

		function injectCss() {
			const tagId = NS + "/style";
			if (document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]")) return;
			const tag = document.createElement("style");
			tag.dataset.pluginCss = tagId;
			tag.textContent = CSS;
			document.head.appendChild(tag);
		}

		const DEFAULTS = {
			enabled: true,
			width: 180,
			right: 24,
			bottom: 20,
			opacity: 1,
			image: "zhuangfangyi.sheet.png",
			lines: ["博士，今天也要好好加油哦！", "唔…这个文件有点难……", "休息一下嘛，博士～"],
			alarmEnabled: false,
			alarmTime: "09:00",
			alarmMessage: "该休息一下啦～",
			alarmMode: "repeat", // "repeat" = daily; "once" = fire once then auto-disable
			pomodoroEnabled: false,
			pomodoroWork: 25,
			pomodoroBreak: 5,
			notesEnabled: false,
			notes: ["喝水时间到～", "记得站起来活动一下"],
			reminderEnabled: false,
			reminderInterval: 60,
			reminderMessage: "该起来活动一下啦！",
			fps: 12,
			sleepAfter: 60
		};

		// sprite-sheet support: image names containing ".sheet." are treated as a
		// frame grid. Layout: rows = states, cols = frames per state.
		const SHEET_COLS = 32;
		const SHEET_ROWS = 5;
		const ROW_BY_STATUS = { idle: 0, thinking: 1, working: 2, done: 3, sleeping: 4 };
		const isSheet = function (image) { return typeof image === "string" && image.indexOf(".sheet.") !== -1; };

		// ---------- settings (localStorage, pure front-end) ----------
		function loadSettings() {
			let v = {};
			try {
				const raw = window.localStorage.getItem(STORAGE_KEY);
				if (raw) v = JSON.parse(raw);
			} catch (e) {}
			if (!v || typeof v !== "object") v = {};
			const out = {};
			for (const k of Object.keys(DEFAULTS)) out[k] = v[k] !== undefined ? v[k] : DEFAULTS[k];
			return out;
		}
		function saveSettings(patch) {
			const next = Object.assign({}, loadSettings(), patch);
			try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch (e) {}
			return next;
		}

		let pet = null;

		function buildPet(settings) {
			const root = document.createElement("div");
			root.id = PET_ID;
			root.className = PET_ID;
			const bubble = document.createElement("div");
			bubble.className = PET_ID + "-bubble";

			let img;
			if (isSheet(settings.image)) {
				// sprite mode: canvas renderer (frame pose redrawn in a fixed window —
				// no background sliding, no horizontal jump between frames)
				img = document.createElement("canvas");
				img.className = PET_ID + "-img " + PET_ID + "-sheet";
			} else {
				// single-image mode: canvas + source image + 60fps curve animation
				img = document.createElement("canvas");
				img.className = PET_ID + "-img " + PET_ID + "-single";
			}
			const pomoEl = document.createElement("div");
			pomoEl.className = PET_ID + "-pomo";
			pomoEl.style.display = "none";
			const noteEl = document.createElement("div");
			noteEl.className = PET_ID + "-note";
			root.appendChild(img);
			root.appendChild(bubble);
			root.appendChild(pomoEl);
			root.appendChild(noteEl);
			document.body.appendChild(root);
			return {
				root: root, img: img, bubble: bubble, pomoEl: pomoEl, noteEl: noteEl, timer: null,
				pomo: null, lines: settings.lines.slice(), status: "idle", alarmFired: null,
				cleanup: [], sheet: isSheet(settings.image) ? { row: 0, col: 0, fps: settings.fps || 6, timer: null, img: null } : null,
				srcImg: null, srcImgSrc: null, animT: 0, animLast: 0, raf: null,
				lastActivity: Date.now()
			};
		}

		function setSheetPosition(state, row) {
			const s = state.sheet;
			if (!s) return;
			s.row = row;
			state.animT = 0; // restart the frame clock on state change
		}

		function drawSheetFrame(state) {
			if (!state.sheet || !state.sheet.img) return;
			const si = state.sheet.img;
			if (!si.naturalWidth) return;
			const cv = state.img;
			const ctx = cv.getContext("2d");
			const fw = si.naturalWidth / SHEET_COLS;
			const fh = si.naturalHeight / SHEET_ROWS;
			const row = state.sheet.row;
			const fps = state.sheet.fps || 12;
			const frameDur = 1000 / fps;
			// pure frame stepping: 32 dense frames keep each step < ~3px,
			// so switching is visually clean (no cross-fade ghosting)
			const i = Math.floor((state.animT / frameDur) % SHEET_COLS);
			ctx.clearRect(0, 0, cv.width, cv.height);
			ctx.drawImage(si, i * fw, row * fh, fw, fh, 0, 0, cv.width, cv.height);
		}

		function startFrames(state) {
			if (!state.sheet || state.sheet.raf) return;
			const s = state.sheet;
			state.animLast = Date.now();
			const tick = function () {
				if (!state.sheet) return;
				const now = Date.now();
				state.animT += now - state.animLast;
				state.animLast = now;
				drawSheetFrame(state);
				s.raf = requestAnimationFrame(tick);
			};
			s.raf = requestAnimationFrame(tick);
			state.cleanup.push(function () { if (s.raf) cancelAnimationFrame(s.raf); });
		}

		function setStatus(state, status) {
			if (!state || state.status === status) return;
			state.status = status;
			if (state.sheet) {
				// sprite mode: switch frame row only
				const row = ROW_BY_STATUS[status];
				if (row !== undefined) setSheetPosition(state, row);
			} else {
				// single mode: pose is driven continuously by the curve animator
				state.animT = 0;
			}
		}

		// ---------- single-image curve animation (60fps interpolated) ----------
		function singlePose(state, t) {
			const s = state.status || "idle";
			let dy = 0, rot = 0;
			if (s === "idle") {
				dy = -12 * Math.sin(Math.PI * (t % 4200) / 2100);
			} else if (s === "sleeping") {
				dy = -3 * Math.sin(Math.PI * (t % 3600) / 1800);
			} else if (s === "thinking") {
				rot = 4 * Math.sin(Math.PI * (t % 2600) / 1300);
				dy = -2;
			} else if (s === "working") {
				dy = -18 * Math.abs(Math.sin(Math.PI * (t % 500) / 250));
			} else if (s === "done") {
				const p = (t % 2600) / 2600;
				if (p < 0.35) {
					const q = p / 0.35;
					dy = -32 * Math.sin(Math.PI * q);
					rot = 8 * Math.sin(Math.PI * q);
				}
			}
			return { dy: dy, rot: rot };
		}

		function drawSingle(state, t) {
			const im = state.srcImg;
			if (!im || !im.naturalWidth || !state.img) return;
			const pose = singlePose(state, t);
			const ctx = state.img.getContext("2d");
			const cw = state.img.width, ch = state.img.height;
			ctx.clearRect(0, 0, cw, ch);
			const scale = Math.min(cw / im.naturalWidth, ch / im.naturalHeight);
			const w = im.naturalWidth * scale;
			const h = im.naturalHeight * scale;
			ctx.save();
			ctx.translate(cw / 2, ch / 2 + pose.dy);
			ctx.rotate(pose.rot * Math.PI / 180);
			ctx.drawImage(im, -w / 2, -h / 2, w, h);
			ctx.restore();
		}

		function startSingleAnim(state) {
			if (state.sheet || state.raf) return;
			state.animLast = Date.now();
			const tick = function () {
				if (!state || state.sheet) return;
				const now = Date.now();
				state.animT += now - state.animLast;
				state.animLast = now;
				drawSingle(state, state.animT);
				state.raf = requestAnimationFrame(tick);
			};
			state.raf = requestAnimationFrame(tick);
			state.cleanup.push(function () { if (state.raf) cancelAnimationFrame(state.raf); });
		}

		function startSleepWatcher(state) {
			const timer = setInterval(function () {
				if (!state || !state.root) return;
				const idleMs = Date.now() - state.lastActivity;
				const settings = loadSettings();
				const after = (settings.sleepAfter === undefined ? 60 : settings.sleepAfter) * 1000;
				if (after > 0 && state.status === "idle" && idleMs > after) {
					setStatus(state, "sleeping");
				} else if (state.status === "sleeping" && idleMs < 2000) {
					setStatus(state, "idle");
				}
			}, 1000);
			state.cleanup.push(function () { clearInterval(timer); });
		}

		function applySettings(state, settings) {
			state.root.style.left = "auto";
			state.root.style.right = settings.right + "px";
			state.root.style.bottom = settings.bottom + "px";
			state.root.style.width = settings.width + "px";
			state.root.style.opacity = String(settings.opacity);
			const url = "/pet-assets/" + settings.image;
			if (state.sheet) {
				// canvas sizing (frame aspect 200:284)
				const w = settings.width;
				const h = Math.round(w * 284 / 200);
				state.img.width = w;
				state.img.height = h;
				state.img.style.width = w + "px";
				state.img.style.height = h + "px";
				// load the sprite image once, then draw the current frame
				if (!state.sheet.img || state.sheet.imgSrc !== url) {
					const im = new Image();
					im.src = url;
					state.sheet.img = im;
					state.sheet.imgSrc = url;
					const self = state;
					im.onload = function () { drawSheetFrame(self); };
				}
				setSheetPosition(state, state.sheet.row);
			} else {
				// single-image mode: canvas sizing + source image load
				const w = settings.width;
				const h = Math.round(w * 284 / 200);
				state.img.width = w;
				state.img.height = h;
				state.img.style.width = w + "px";
				state.img.style.height = h + "px";
				if (!state.srcImg || state.srcImgSrc !== url) {
					const im = new Image();
					im.src = url;
					state.srcImg = im;
					state.srcImgSrc = url;
				}
				drawSingle(state, state.animT);
			}
			state.lines = settings.lines && settings.lines.length ? settings.lines.slice() : DEFAULTS.lines;
			if (state.sheet && settings.fps && state.sheet.fps !== settings.fps) {
				state.sheet.fps = settings.fps;
			}
		}

		function speak(state) {
			if (!state || !state.lines.length) return;
			const line = state.lines[Math.floor(Math.random() * state.lines.length)];
			state.bubble.textContent = line;
			state.root.classList.add(PET_ID + "-show");
			// bubble takes the head slot: hide pomodoro badge and sticky note while speaking
			if (state.pomoEl) state.pomoEl.style.display = "none";
			if (state.noteEl) state.noteEl.style.opacity = "0";
			clearTimeout(state.timer);
			state.timer = setTimeout(function () {
				state.root.classList.remove(PET_ID + "-show");
				// restore pomodoro badge / sticky note if still active
				const settings = loadSettings();
				if (state.pomo && state.pomoEl && settings.pomodoroEnabled) state.pomoEl.style.display = "block";
				if (state.noteEl && settings.notesEnabled) state.noteEl.style.opacity = "1";
			}, 2200);
		}

		// ---------- reminder mutex (anti-bombardment) ----------
		function remindGuard(state) {
			const now = Date.now();
			if (state.busyUntil && now < state.busyUntil) return false;
			state.busyUntil = now + 10000; // 10s cooldown between any reminders
			return true;
		}

		// ---------- audio ----------
		let warmAC = null;
		function warmAudio() {
			if (!warmAC) {
				try {
					const AC = window.AudioContext || window.webkitAudioContext;
					if (AC) warmAC = new AC();
				} catch (e) {}
			}
			if (warmAC && warmAC.state === "suspended") warmAC.resume().catch(function () {});
		}
		function beep() {
			try {
				const AC = window.AudioContext || window.webkitAudioContext;
				const ac = warmAC || (AC ? new AC() : null);
				if (!ac) return;
				const osc = ac.createOscillator();
				const gain = ac.createGain();
				osc.connect(gain);
				gain.connect(ac.destination);
				osc.type = "sine";
				osc.frequency.value = 880;
				gain.gain.setValueAtTime(0.22, ac.currentTime);
				gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.5);
				osc.start();
				osc.stop(ac.currentTime + 0.5);
			} catch (e) {}
		}
		function notify(message) {
			beep();
			if (!("Notification" in window)) return;
			try {
				if (Notification.permission === "granted") {
					new Notification("dsh-pet", { body: message });
				} else if (Notification.permission === "default") {
					Notification.requestPermission();
				}
			} catch (e) {}
		}

		// ---------- alarm ----------
		const ALARM_FIRED_KEY = "dsh-pet:alarm-fired";
		function readAlarmFired() {
			try { return window.localStorage.getItem(ALARM_FIRED_KEY); } catch (e) { return null; }
		}
		function writeAlarmFired(key) {
			try { window.localStorage.setItem(ALARM_FIRED_KEY, key); } catch (e) {}
		}
		function startAlarm(state) {
			// restore the "already fired today" marker across reloads/restarts
			state.alarmFired = readAlarmFired();
			const timer = setInterval(function () {
				const settings = loadSettings();
				if (!settings.alarmEnabled) return;
				const now = new Date();
				const hh = String(now.getHours());
				const mm = String(now.getMinutes());
				const current = (hh.length < 2 ? "0" + hh : hh) + ":" + (mm.length < 2 ? "0" + mm : mm);
				if (current === settings.alarmTime) {
					const key = now.toDateString() + settings.alarmTime;
					if (state.alarmFired === key) return;
					state.alarmFired = key;
					writeAlarmFired(key);
					if (remindGuard(state)) {
						notify(settings.alarmMessage || "该休息一下啦～");
						speak(state);
						setStatus(state, "done");
						setTimeout(function () { if (state.status === "done") setStatus(state, "idle"); }, 3000);
					}
					if (settings.alarmMode === "once") {
						// one-shot: auto-disable after firing
						saveSettings({ alarmEnabled: false });
					}
				}
			}, 15000);
			state.cleanup.push(function () { clearInterval(timer); });
		}

		// ---------- pomodoro (wall-clock persisted) ----------
		const POMO_STATE_KEY = "dsh-pet:pomo";
		function savePomo(state) {
			try { window.localStorage.setItem(POMO_STATE_KEY, JSON.stringify({ phase: state.pomo.phase, endAt: state.pomo.endAt })); } catch (e) {}
		}
		function clearPomoStorage() {
			try { window.localStorage.removeItem(POMO_STATE_KEY); } catch (e) {}
		}
		function updatePomo(state) {
			if (!state || !state.pomo || !state.pomoEl) return;
			const total = Math.max(0, Math.ceil(state.pomo.remainMs / 1000));
			const mm = String(Math.floor(total / 60));
			const ss = String(total % 60);
			const label = state.pomo.phase === "work" ? "🍅 工作 " : "☕ 休息 ";
			state.pomoEl.textContent = label + (mm.length < 2 ? "0" + mm : mm) + ":" + (ss.length < 2 ? "0" + ss : ss);
		}
		function stopPomo(state) {
			state.pomo = null;
			if (state.pomoEl) state.pomoEl.style.display = "none";
			clearPomoStorage();
		}

		// ---------- sticky notes ----------
		const REMIND_LAST_KEY = "dsh-pet:remind-last";
		function startNotes(state) {
			let idx = 0;
			const timer = setInterval(function () {
				if (!state || !state.noteEl) return;
				const settings = loadSettings();
				const notes = settings.notes && settings.notes.length ? settings.notes : null;
				if (!settings.notesEnabled || !notes) {
					state.noteEl.style.opacity = "0";
					return;
				}
				idx = idx % notes.length;
				state.noteEl.textContent = "📌 " + notes[idx];
				state.noteEl.style.opacity = "1";
				idx = (idx + 1) % notes.length;
			}, 4000);
			state.cleanup.push(function () { clearInterval(timer); });
		}

		// ---------- interval reminder (sitting / water) ----------
		function startReminder(state) {
			const timer = setInterval(function () {
				if (!state) return;
				const settings = loadSettings();
				if (!settings.reminderEnabled) return;
				const interval = Math.max(1, settings.reminderInterval || 60) * 60000;
				const now = Date.now();
				let last = 0;
				try { last = parseInt(window.localStorage.getItem(REMIND_LAST_KEY), 10) || 0; } catch (e) {}
				if (last === 0) {
					// first run: start the clock now, don't remind immediately
					try { window.localStorage.setItem(REMIND_LAST_KEY, String(now)); } catch (e) {}
					return;
				}
				if (now - last >= interval) {
					try { window.localStorage.setItem(REMIND_LAST_KEY, String(now)); } catch (e) {}
					if (remindGuard(state)) {
						notify(settings.reminderMessage || "该起来活动一下啦！");
						speak(state);
						setStatus(state, "done");
						setTimeout(function () { if (state.status === "done") setStatus(state, "idle"); }, 2500);
					}
				}
			}, 20000);
			state.cleanup.push(function () { clearInterval(timer); });
		}
		function startPomodoro(state) {
			const timer = setInterval(function () {
				const settings = loadSettings();
				if (!settings.pomodoroEnabled) {
					if (state.pomo) stopPomo(state);
					return;
				}
				if (!state.pomo) {
					let restored = null;
					try {
						const raw = window.localStorage.getItem(POMO_STATE_KEY);
						if (raw) restored = JSON.parse(raw);
					} catch (e) {}
					const workMs = (settings.pomodoroWork || 25) * 60000;
					const breakMs = (settings.pomodoroBreak || 5) * 60000;
					if (restored && (restored.phase === "work" || restored.phase === "break") && typeof restored.endAt === "number") {
						if (restored.endAt - Date.now() > 0) {
							state.pomo = { phase: restored.phase, endAt: restored.endAt };
						} else {
							state.pomo = restored.phase === "work"
								? { phase: "break", endAt: Date.now() + breakMs }
								: { phase: "work", endAt: Date.now() + workMs };
							notify(restored.phase === "work" ? "🍅 工作结束，休息一下吧！" : "☕ 休息结束，开始下一轮！");
							speak(state);
						}
					} else {
						state.pomo = { phase: "work", endAt: Date.now() + workMs };
					}
					savePomo(state);
					if (state.pomoEl) state.pomoEl.style.display = "block";
					setStatus(state, state.pomo.phase === "work" ? "working" : "idle");
				}
				state.pomo.remainMs = state.pomo.endAt - Date.now();
				updatePomo(state);
				if (state.pomo.remainMs <= 0) {
					const loud = remindGuard(state);
					if (state.pomo.phase === "work") {
						if (loud) notify("🍅 工作结束，休息一下吧！");
						if (loud) speak(state);
						state.pomo = { phase: "break", endAt: Date.now() + (settings.pomodoroBreak || 5) * 60000 };
						savePomo(state);
						setStatus(state, "done");
						setTimeout(function () { if (state.status === "done") setStatus(state, "idle"); }, 2500);
					} else {
						if (loud) notify("☕ 休息结束，开始下一轮！");
						if (loud) speak(state);
						state.pomo = { phase: "work", endAt: Date.now() + (settings.pomodoroWork || 25) * 60000 };
						savePomo(state);
						setStatus(state, "working");
					}
					updatePomo(state);
				}
			}, 1000);
			state.cleanup.push(function () { clearInterval(timer); });
		}
		// ---------- drag ----------
		function enableDrag(state) {
			const root = state.root;
			let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;
			root.addEventListener("pointerdown", function (e) {
				if (e.button !== 0) return;
				dragging = true;
				sx = e.clientX; sy = e.clientY;
				const r = root.getBoundingClientRect();
				ox = r.left; oy = r.top;
				root.setPointerCapture(e.pointerId);
				warmAudio();
			});
			root.addEventListener("pointermove", function (e) {
				if (!dragging) return;
				const nx = ox + (e.clientX - sx);
				const ny = oy + (e.clientY - sy);
				root.style.right = "auto";
				root.style.bottom = "auto";
				root.style.left = Math.max(0, Math.min(nx, window.innerWidth - root.offsetWidth)) + "px";
				root.style.top = Math.max(0, Math.min(ny, window.innerHeight - root.offsetHeight)) + "px";
			});
			const finish = function () {
				if (!dragging) return;
				dragging = false;
				const r = root.getBoundingClientRect();
				const right = Math.round(window.innerWidth - r.right);
				const bottom = Math.round(window.innerHeight - r.bottom);
				saveSettings({ right: right, bottom: bottom });
				root.style.right = right + "px";
				root.style.bottom = bottom + "px";
				root.style.left = "auto";
				root.style.top = "auto";
			};
			root.addEventListener("pointerup", finish);
			root.addEventListener("pointercancel", finish);
		}

		// ---------- agent status linkage ----------
		function startStatusWatch(state, ctx) {
			let prevRunning = null;
			const timer = setInterval(function () {
				const sessions = ctx.get("sessions");
				let running = false;
				if (sessions && typeof sessions.list === "function") {
					try {
						const list = sessions.list();
						running = Array.isArray(list) && list.some(function (s) { return !!s.running; });
					} catch (e) {}
				}
				if (prevRunning === null) { prevRunning = running; return; }
				if (running && !prevRunning) {
					// agent just started: think first (1.8s), then work
					setStatus(state, "thinking");
					state.thinkTimer && clearTimeout(state.thinkTimer);
					state.thinkTimer = setTimeout(function () {
						if (state.status === "thinking") setStatus(state, "working");
					}, 1800);
				} else if (!running && prevRunning) {
					setStatus(state, "done");
					setTimeout(function () { if (state.status === "done") setStatus(state, "idle"); }, 2500);
				} else if (running && state.status === "idle") {
					setStatus(state, "working");
				}
				prevRunning = running;
			}, 500);
			state.cleanup.push(function () { clearInterval(timer); });
		}

		// ---------- settings panel ----------
		function showPanel(state, onClose, applyOrRebuild) {
			const old = document.getElementById(PANEL_ID);
			if (old) old.remove();
			warmAudio();
			const settings = loadSettings();

			const panel = document.createElement("div");
			panel.id = PANEL_ID;
			panel.className = PANEL_ID;

			const title = document.createElement("h3");
			title.textContent = "宠物设置";
			panel.appendChild(title);

			const mkRow = function (labelText, inputEl) {
				const row = document.createElement("div");
				row.className = "dshPetRow";
				const lab = document.createElement("label");
				lab.textContent = labelText;
				row.appendChild(lab);
				row.appendChild(inputEl);
				panel.appendChild(row);
			};

			const enabled = document.createElement("input");
			enabled.type = "checkbox";
			enabled.checked = !!settings.enabled;
			const enabledRow = document.createElement("div");
			enabledRow.className = "dshPetRow";
			const lab0 = document.createElement("label");
			lab0.textContent = "启用";
			enabledRow.appendChild(lab0);
			enabledRow.appendChild(enabled);
			panel.appendChild(enabledRow);

			const width = document.createElement("input");
			width.type = "number"; width.min = "60"; width.max = "500"; width.value = String(settings.width);
			mkRow("大小", width);

			const right = document.createElement("input");
			right.type = "number"; right.value = String(settings.right);
			mkRow("右边距", right);

			const bottom = document.createElement("input");
			bottom.type = "number"; bottom.value = String(settings.bottom);
			mkRow("下边距", bottom);

			const opacity = document.createElement("input");
			opacity.type = "range"; opacity.min = "0.2"; opacity.max = "1"; opacity.step = "0.05"; opacity.value = String(settings.opacity);
			mkRow("透明度", opacity);

			// skin picker: dropdown (known skins) + custom input + live preview
			const KNOWN_SKINS = ["zhuangfangyi.sheet.png", "zhuangfangyi.png"];
			const imageSel = document.createElement("select");
			KNOWN_SKINS.forEach(function (n) {
				const opt = document.createElement("option");
				opt.value = n; opt.textContent = n;
				imageSel.appendChild(opt);
			});
			const customOpt = document.createElement("option");
			customOpt.value = "__custom__"; customOpt.textContent = "自定义…";
			imageSel.appendChild(customOpt);
			const isKnown = KNOWN_SKINS.indexOf(settings.image) !== -1;
			imageSel.value = isKnown ? settings.image : "__custom__";

			const imageInput = document.createElement("input");
			imageInput.type = "text";
			imageInput.value = isKnown ? "" : settings.image;
			imageInput.placeholder = "zhuangfangyi.png";

			const imagePreview = document.createElement("div");
			imagePreview.style.cssText = "display:block;margin-top:6px;width:88px;height:120px;border:1px solid rgba(0,0,0,.15);border-radius:8px;background:#fff;background-size:contain;background-repeat:no-repeat;background-position:center";

			const updateSkinUI = function () {
				const custom = imageSel.value === "__custom__";
				imageInput.style.display = custom ? "block" : "none";
				const name = custom ? imageInput.value.trim() : imageSel.value;
				if (!name) {
					imagePreview.style.display = "none";
					return;
				}
				imagePreview.style.display = "block";
				imagePreview.style.backgroundImage = "url('/pet-assets/" + name + "')";
				if (isSheet(name)) {
					// sprite sheet: preview the first cell (idle frame 0), not the whole grid
					imagePreview.style.backgroundSize = (SHEET_COLS * 100) + "% " + (SHEET_ROWS * 100) + "%";
					imagePreview.style.backgroundPosition = "0% 0%";
				} else {
					imagePreview.style.backgroundSize = "contain";
					imagePreview.style.backgroundPosition = "center";
				}
			};
			imageSel.addEventListener("change", function () {
				if (imageSel.value !== "__custom__") imageInput.value = "";
				updateSkinUI();
			});
			imageInput.addEventListener("input", updateSkinUI);
			mkRow("皮肤图", imageSel);
			panel.appendChild(imageInput);
			panel.appendChild(imagePreview);
			const hint = document.createElement("div");
			hint.className = "dshPetHint";
			hint.textContent = "下拉选内置皮肤，或选「自定义…」填文件名（图片放插件 assets/ 目录）";
			panel.appendChild(hint);
			updateSkinUI();

			const lines = document.createElement("textarea");
			lines.value = settings.lines.join(String.fromCharCode(10));
			const linesLab = document.createElement("label");
			linesLab.textContent = "台词（每行一条）";
			linesLab.style.cssText = "display:block;margin-top:8px;opacity:.85";
			panel.appendChild(linesLab);
			panel.appendChild(lines);

			// animation section (sprite fps + sleep timeout)
			const animSec = document.createElement("div");
			animSec.className = "dshPetSec";
			const animTitle = document.createElement("h3");
			animTitle.textContent = "动画";
			animSec.appendChild(animTitle);

			const fps = document.createElement("input");
			fps.type = "number"; fps.min = "1"; fps.max = "32"; fps.value = String(settings.fps === undefined ? 6 : settings.fps);
			const fpsRow = document.createElement("div");
			fpsRow.className = "dshPetRow";
			const labF = document.createElement("label");
			labF.textContent = "帧率";
			fpsRow.appendChild(labF);
			fpsRow.appendChild(fps);
			animSec.appendChild(fpsRow);

			const sleepAfter = document.createElement("input");
			sleepAfter.type = "number"; sleepAfter.min = "0"; sleepAfter.max = "3600"; sleepAfter.value = String(settings.sleepAfter === undefined ? 60 : settings.sleepAfter);
			const sleepRow = document.createElement("div");
			sleepRow.className = "dshPetRow";
			const labS = document.createElement("label");
			labS.textContent = "入睡秒";
			sleepRow.appendChild(labS);
			sleepRow.appendChild(sleepAfter);
			animSec.appendChild(sleepRow);

			const animHint = document.createElement("div");
			animHint.className = "dshPetHint";
			animHint.textContent = "帧率仅对精灵图生效；入睡秒 0=禁用睡觉";
			animSec.appendChild(animHint);
			panel.appendChild(animSec);

			const sec = document.createElement("div");
			sec.className = "dshPetSec";
			const secTitle = document.createElement("h3");
			secTitle.textContent = "闹钟";
			sec.appendChild(secTitle);

			const alarmEnabled = document.createElement("input");
			alarmEnabled.type = "checkbox";
			alarmEnabled.checked = !!settings.alarmEnabled;
			const alarmRow = document.createElement("div");
			alarmRow.className = "dshPetRow";
			const labA = document.createElement("label");
			labA.textContent = "启用";
			alarmRow.appendChild(labA);
			alarmRow.appendChild(alarmEnabled);
			sec.appendChild(alarmRow);

			const alarmTime = document.createElement("input");
			alarmTime.type = "text"; alarmTime.value = settings.alarmTime; alarmTime.placeholder = "09:00";
			const timeRow = document.createElement("div");
			timeRow.className = "dshPetRow";
			const labT = document.createElement("label");
			labT.textContent = "时间";
			timeRow.appendChild(labT);
			timeRow.appendChild(alarmTime);
			sec.appendChild(timeRow);

			const alarmMode = document.createElement("select");
			const optRepeat = document.createElement("option");
			optRepeat.value = "repeat"; optRepeat.textContent = "每天";
			const optOnce = document.createElement("option");
			optOnce.value = "once"; optOnce.textContent = "一次";
			alarmMode.appendChild(optRepeat);
			alarmMode.appendChild(optOnce);
			alarmMode.value = settings.alarmMode === "once" ? "once" : "repeat";
			const modeRow = document.createElement("div");
			modeRow.className = "dshPetRow";
			const labMo = document.createElement("label");
			labMo.textContent = "模式";
			modeRow.appendChild(labMo);
			modeRow.appendChild(alarmMode);
			sec.appendChild(modeRow);

			const alarmMessage = document.createElement("input");
			alarmMessage.type = "text"; alarmMessage.value = settings.alarmMessage; alarmMessage.placeholder = "该休息一下啦～";
			const msgRow = document.createElement("div");
			msgRow.className = "dshPetRow";
			const labM = document.createElement("label");
			labM.textContent = "提示";
			msgRow.appendChild(labM);
			msgRow.appendChild(alarmMessage);
			sec.appendChild(msgRow);

			const alarmHint = document.createElement("div");
			alarmHint.className = "dshPetHint";
			alarmHint.textContent = "每天 = 每日循环；一次 = 响一次后自动关闭。到点响铃 + 系统通知（需允许通知权限）";
			sec.appendChild(alarmHint);
			panel.appendChild(sec);

			// pomodoro section
			const pomoSec = document.createElement("div");
			pomoSec.className = "dshPetSec";
			const pomoTitle = document.createElement("h3");
			pomoTitle.textContent = "番茄钟";
			pomoSec.appendChild(pomoTitle);

			const pomoEnabled = document.createElement("input");
			pomoEnabled.type = "checkbox";
			pomoEnabled.checked = !!settings.pomodoroEnabled;
			const pomoRow = document.createElement("div");
			pomoRow.className = "dshPetRow";
			const labP = document.createElement("label");
			labP.textContent = "启用";
			pomoRow.appendChild(labP);
			pomoRow.appendChild(pomoEnabled);
			pomoSec.appendChild(pomoRow);

			const pomoWork = document.createElement("input");
			pomoWork.type = "number"; pomoWork.min = "1"; pomoWork.max = "120"; pomoWork.value = String(settings.pomodoroWork === undefined ? 25 : settings.pomodoroWork);
			const workRow = document.createElement("div");
			workRow.className = "dshPetRow";
			const labW = document.createElement("label");
			labW.textContent = "工作分";
			workRow.appendChild(labW);
			workRow.appendChild(pomoWork);
			pomoSec.appendChild(workRow);

			const pomoBreak = document.createElement("input");
			pomoBreak.type = "number"; pomoBreak.min = "1"; pomoBreak.max = "60"; pomoBreak.value = String(settings.pomodoroBreak === undefined ? 5 : settings.pomodoroBreak);
			const breakRow = document.createElement("div");
			breakRow.className = "dshPetRow";
			const labB = document.createElement("label");
			labB.textContent = "休息分";
			breakRow.appendChild(labB);
			breakRow.appendChild(pomoBreak);
			pomoSec.appendChild(breakRow);

			const pomoHint = document.createElement("div");
			pomoHint.className = "dshPetHint";
			pomoHint.textContent = "工作→休息循环；宠物头顶显示倒计时，到点通知+宠物说话";
			pomoSec.appendChild(pomoHint);
			panel.appendChild(pomoSec);

			// sticky notes section
			const noteSec = document.createElement("div");
			noteSec.className = "dshPetSec";
			const noteTitle = document.createElement("h3");
			noteTitle.textContent = "便签";
			noteSec.appendChild(noteTitle);

			const notesEnabled = document.createElement("input");
			notesEnabled.type = "checkbox";
			notesEnabled.checked = !!settings.notesEnabled;
			const notesRow = document.createElement("div");
			notesRow.className = "dshPetRow";
			const labNe = document.createElement("label");
			labNe.textContent = "启用";
			notesRow.appendChild(labNe);
			notesRow.appendChild(notesEnabled);
			noteSec.appendChild(notesRow);

			const notesInput = document.createElement("textarea");
			notesInput.style.height = "64px";
			notesInput.value = (settings.notes && settings.notes.length ? settings.notes : []).join(String.fromCharCode(10));
			notesInput.placeholder = "每行一条，如：喝水 / 站起来活动";
			noteSec.appendChild(notesInput);

			const noteHint = document.createElement("div");
			noteHint.className = "dshPetHint";
			noteHint.textContent = "宠物头顶便利贴循环显示";
			noteSec.appendChild(noteHint);
			panel.appendChild(noteSec);

			// interval reminder section (sitting / water)
			const remSec = document.createElement("div");
			remSec.className = "dshPetSec";
			const remTitle = document.createElement("h3");
			remTitle.textContent = "久坐/喝水提醒";
			remSec.appendChild(remTitle);

			const remEnabled = document.createElement("input");
			remEnabled.type = "checkbox";
			remEnabled.checked = !!settings.reminderEnabled;
			const remRow = document.createElement("div");
			remRow.className = "dshPetRow";
			const labRe = document.createElement("label");
			labRe.textContent = "启用";
			remRow.appendChild(labRe);
			remRow.appendChild(remEnabled);
			remSec.appendChild(remRow);

			const remInterval = document.createElement("input");
			remInterval.type = "number"; remInterval.min = "5"; remInterval.max = "300"; remInterval.value = String(settings.reminderInterval === undefined ? 60 : settings.reminderInterval);
			const remIntRow = document.createElement("div");
			remIntRow.className = "dshPetRow";
			const labRi = document.createElement("label");
			labRi.textContent = "间隔分";
			remIntRow.appendChild(labRi);
			remIntRow.appendChild(remInterval);
			remSec.appendChild(remIntRow);

			const remMessage = document.createElement("input");
			remMessage.type = "text"; remMessage.value = settings.reminderMessage; remMessage.placeholder = "该起来活动一下啦！";
			const remMsgRow = document.createElement("div");
			remMsgRow.className = "dshPetRow";
			const labRm = document.createElement("label");
			labRm.textContent = "提示语";
			remMsgRow.appendChild(labRm);
			remMsgRow.appendChild(remMessage);
			remSec.appendChild(remMsgRow);

			const remHint = document.createElement("div");
			remHint.className = "dshPetHint";
			remHint.textContent = "到点通知 + 宠物提醒；重启后不重置计时";
			remSec.appendChild(remHint);
			panel.appendChild(remSec);

			const foot = document.createElement("div");
			foot.className = "dshPetFoot";
			const ok = document.createElement("button");
			ok.className = "dshPetOk";
			ok.textContent = "保存";
			const cancel = document.createElement("button");
			cancel.textContent = "取消";
			foot.appendChild(cancel);
			foot.appendChild(ok);
			panel.appendChild(foot);

			const pos = function () {
				const rect = state.root.getBoundingClientRect();
				const pw = panel.offsetWidth || 290;
				const ph = panel.offsetHeight || 420;
				const vw = window.innerWidth;
				const vh = window.innerHeight;
				// 默认：面板放在宠物上方，右边缘对齐宠物右边缘
				let left = rect.right - pw;
				let top = rect.top - ph;
				// 上方放不下 -> 放到宠物下方
				if (top < 8) top = rect.bottom + 8;
				// 下方也放不下 -> 贴底部（向内收）
				if (top + ph > vh - 8) top = Math.max(8, vh - ph - 8);
				// 水平钳制在视口内
				if (left < 8) left = 8;
				if (left + pw > vw - 8) left = Math.max(8, vw - pw - 8);
				panel.style.left = left + "px";
				panel.style.top = top + "px";
			};
			document.body.appendChild(panel);
			pos();

			const commit = function () {
				const next = saveSettings({
					enabled: enabled.checked,
					width: Math.min(500, Math.max(60, parseInt(width.value, 10) || 180)),
					right: parseInt(right.value, 10) || 0,
					bottom: parseInt(bottom.value, 10) || 0,
					opacity: parseFloat(opacity.value) || 1,
					image: imageSel.value === "__custom__" ? (imageInput.value.trim() || "zhuangfangyi.png") : imageSel.value,
					lines: (function () {
						const arr = lines.value.split(String.fromCharCode(10)).map(function (s) { return s.trim(); }).filter(Boolean);
						return arr.length ? arr : DEFAULTS.lines;
				})(),
					alarmEnabled: alarmEnabled.checked,
					alarmTime: /^[0-2][0-9]:[0-5][0-9]$/.test(alarmTime.value.trim()) ? alarmTime.value.trim() : "09:00",
					alarmMessage: alarmMessage.value.trim() || "该休息一下啦～",
					alarmMode: alarmMode.value === "once" ? "once" : "repeat",
					pomodoroEnabled: pomoEnabled.checked,
					pomodoroWork: Math.min(120, Math.max(1, parseInt(pomoWork.value, 10) || 25)),
					pomodoroBreak: Math.min(60, Math.max(1, parseInt(pomoBreak.value, 10) || 5)),
					notesEnabled: notesEnabled.checked,
					notes: (function () {
						const arr = notesInput.value.split(String.fromCharCode(10)).map(function (s) { return s.trim(); }).filter(Boolean);
						return arr.length ? arr : DEFAULTS.notes;
					})(),
					reminderEnabled: remEnabled.checked,
					reminderInterval: Math.min(300, Math.max(5, parseInt(remInterval.value, 10) || 60)),
					reminderMessage: remMessage.value.trim() || "该起来活动一下啦！",
					fps: Math.min(32, Math.max(1, parseInt(fps.value, 10) || 12)),
					sleepAfter: Math.max(0, parseInt(sleepAfter.value, 10) || 60)
				});
				if (alarmEnabled.checked && "Notification" in window && Notification.permission === "default") {
					Notification.requestPermission();
				}
				if (applyOrRebuild) applyOrRebuild(next);
				else applySettings(state, next);
				close();
			};
			const close = function () {
				panel.remove();
				document.removeEventListener("mousedown", outside, true);
				if (onClose) onClose();
			};
			const outside = function (e) {
				if (!panel.contains(e.target)) close();
			};
			setTimeout(function () { document.addEventListener("mousedown", outside, true); }, 0);
			ok.addEventListener("click", commit);
			cancel.addEventListener("click", close);
		}

		// ---------- apply ----------
		function apply(ctx) {
			injectCss();
			let state = null;

			const unmount = function () {
				if (!state) return;
				state.cleanup.forEach(function (fn) { try { fn(); } catch (e) {} });
				state.root.remove();
				state = null;
			};
			const mount = function (settings) {
				unmount();
				state = buildPet(settings);
				const poke = function () { if (state) state.lastActivity = Date.now(); };
				state.root.addEventListener("click", function () { poke(); speak(state); });
				state.root.addEventListener("contextmenu", function (e) {
					e.preventDefault();
					poke();
					showPanel(state, null, applyOrRebuild);
				});
				state.root.addEventListener("pointerdown", poke);
				enableDrag(state);
				startAlarm(state);
				startPomodoro(state);
				startNotes(state);
				startReminder(state);
				startStatusWatch(state, ctx);
				startFrames(state);
				startSingleAnim(state);
				startSleepWatcher(state);
				applySettings(state, settings);
			};
			const applyOrRebuild = function (next) {
				if (!state) { mount(next); return; }
				// 渲染模式切换（单图 <-> 精灵图）需要重建 DOM
				const wantSheet = isSheet(next.image);
				if (!!state.sheet !== wantSheet) {
					mount(next);
				} else {
					applySettings(state, next);
				}
			};

			const settings = loadSettings();
			if (settings.enabled) mount(settings);

			ctx.effect(function () {
				return function () { unmount(); };
			}, "dsh-pet: teardown");
		}

		/** Cordis service dependencies:
		 *  - sessions: provided by dsh-client-runtime (agent running-state watch)
		 *  - connection: reserved for future API access
		 */
		const inject = ["sessions", "connection"];
		exports.inject = inject;

		exports.apply = apply;
		return module.exports;
	}
});
