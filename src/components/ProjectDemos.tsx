function Branches({ count, converge = false }: { count: number; converge?: boolean }) {
	return (
		<svg className="branches" viewBox="0 0 600 32" preserveAspectRatio="none" aria-hidden="true">
			{Array.from({ length: count }, (_, index) => {
				const branch = ((index + 0.5) * 600) / count;
				const start = converge ? branch : 300;
				const end = converge ? 300 : branch;
				const path = `M ${start} 0 C ${start} 24 ${end} 8 ${end} 32`;
				return (
					<g key={index}>
						<path d={path} />
						<path className="pulse" d={path} pathLength="100" />
					</g>
				);
			})}
		</svg>
	);
}

function ThemePreview() {
	return (
		<div className="theme-preview" role="img" aria-label="Dashboard preview with the new dark mode toggle enabled">
			<div className="preview-heading">
				Dashboard
				<span className="theme-switch"><span /></span>
			</div>
			<svg viewBox="0 0 300 36" aria-hidden="true">
				<path d="M0 30L16 21 29 24 48 10 68 19 82 15 96 18 119 6 133 10 148 3V36H0Z" fill="currentColor" opacity=".16" />
				<path d="M0 30L16 21 29 24 48 10 68 19 82 15 96 18 119 6 133 10 148 3" fill="none" stroke="currentColor" strokeWidth="2" />
				{[12, 21, 15, 25, 20, 30, 23, 34].map((height, i) => (
					<rect key={i} x={172 + i * 16.5} y={36 - height} width="11" height={height} rx="2" fill="currentColor" />
				))}
			</svg>
		</div>
	);
}

const agentIcons = {
	"Claude Opus 4.6": "claude-color",
	"GPT-6.3 Astra": "openai",
	"Gemini 3.1 Pro": "gemini-color",
	"Claude Code": "claudecode-color",
	Codex: "codex-color",
};

function AgentCard({ tool, role, task }: {
	tool: keyof typeof agentIcons;
	role: string;
	task: string;
}) {
	const [name, ...details] = tool.split(" ");
	return (
		<span>
			<span className="agent-provider">
				<img src={import.meta.env.BASE_URL + "providers/" + agentIcons[tool] + ".svg"} alt="" />
				<span>
					{name} {details.length > 0 && <span className="model-detail">{details.join(" ")}</span>}
				</span>
			</span>
			<span className="agent-role">{role}</span> Agent
			<small>{task}</small>
		</span>
	);
}

export function ForgeFlow() {
	return (
		<figure className="visual flow" aria-label="How Forge coordinates agents">
			<figcaption>Example team · Models and tools</figcaption>
			<q>Add a dark mode toggle.</q>
			<Branches count={3} />
			<div className="agents planning">
				<AgentCard tool="Claude Opus 4.6" role="Product Lead" task="Requirements" />
				<AgentCard tool="GPT-6.3 Astra" role="Tech Lead" task="Architecture" />
				<AgentCard tool="Gemini 3.1 Pro" role="Designer" task="Mockup" />
			</div>
			<Branches count={3} converge />
			<div className="milestone">You approved the plan</div>
			<Branches count={2} />
			<div className="agents development">
				<AgentCard tool="Claude Code" role="Developer" task="Theme controls" />
				<AgentCard tool="Codex" role="Developer" task="Saved preference" />
			</div>
			<Branches count={2} converge />
			<ThemePreview />
			<div className="review-line">✓ Reviewer and Critic agents approved</div>
			<div className="signoff">Ready for your sign-off</div>
		</figure>
	);
}

function PageVariant({ variant }: { variant: "A" | "B" }) {
	const centered = variant === "B";
	return (
		<div className="variant">
			<span>Variant {variant}</span>
			<svg className="mini-page" viewBox="0 0 240 138" aria-hidden="true">
				<path fill="#eff1f7" d="M0 0h240v16H0z" />
				{[9, 16, 23].map(x => <circle key={x} cx={x} cy="8" r="2" fill="#aab1c8" />)}
				<rect x="54" y="5" width="132" height="6" rx="3" fill="white" />
				<path fill="currentColor" d="M12 34l6-10 6 10zm9 0 5-8 5 8z" />
				<path stroke="#b1b8cc" strokeWidth="3" strokeLinecap="round" d="M157 29h17m9 0h17m9 0h17" />
				<svg x={centered ? 0 : 126} y={centered ? 98 : 44} width={centered ? 240 : 102} height={centered ? 40 : 82}>
					<rect width="100%" height="100%" fill="#e3e9ff" />
					<circle cx="71%" cy="29%" r="9" fill="#ffbd67" />
					<path fill="#9baef5" d={centered ? "M0 30L54 6l60 26 26-12 48 17 52-24v27H0Z" : "M0 49l35-32 67 58v7H0Z"} />
					<path fill="#526de0" d={centered ? "M0 15l81 23 67-30 92 26v6H0Z" : "M0 78l70-44 32 22v26H0Z"} />
					<path fill="#1c328d" d={centered ? "M0 39l94-17 45 15 101-21v24H0Z" : "M0 42l102 34v6H0Z"} />
				</svg>
				<g transform={centered ? "translate(120 49)" : "translate(58 58)"}>
					<path className="mini-heading" stroke="#20294a" strokeWidth="7" d="M-46 0h92" />
					<path stroke="#c1c7d7" strokeWidth="4" d={centered ? "M-35 13h70" : "M-46 14h81m-81 9h64"} />
					<rect className="mini-cta" x={centered ? -26 : -46} y={centered ? 24 : 38} width="52" height="15" rx="7.5" fill="currentColor" />
					<path stroke="white" strokeWidth="2" d={centered ? "M-12 31.5h24" : "M-32 45.5h24"} />
				</g>
			</svg>
		</div>
	);
}

function AccuracyBar({ label, value }: { label: string; value: number }) {
	return (
		<div className="accuracy-series">
			<span>{label}</span>
			<div className="accuracy-track" aria-hidden="true"><div style={{ width: value + "%" }} /></div>
			<strong>{value}%</strong>
		</div>
	);
}

export function AccuracyChart() {
	return (
		<figure className="visual accuracy">
			<figcaption>A/B test prediction</figcaption>
			<div className="prediction-question">Which page will convert better?</div>
			<div className="variants">
				<PageVariant variant="A" />
				<PageVariant variant="B" />
			</div>
			<div className="prediction">Predicted winner · Variant B</div>
			<div className="accuracy-results">
				<div>Prediction accuracy across tests</div>
				<AccuracyBar label="Human" value={46} />
				<AccuracyBar label="Spiralyze model" value={65} />
			</div>
		</figure>
	);
}
