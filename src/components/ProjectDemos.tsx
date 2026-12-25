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

export function ForgeFlow() {
	return (
		<figure className="visual flow" aria-label="How Forge coordinates agents">
			<figcaption>Your request to the AI agents</figcaption>
			<q>Add a dark mode toggle.</q>
			<Branches count={3} />
			<div className="agents">
				<span>Product Lead Agent<small>Requirements</small></span>
				<span>Tech Lead Agent<small>Architecture</small></span>
				<span>Designer Agent<small>Mockup</small></span>
			</div>
			<Branches count={3} converge />
			<div className="milestone">You approve the plan</div>
			<Branches count={2} />
			<div className="agents">
				<span>Developer Agent<small>Theme controls</small></span>
				<span>Developer Agent<small>Saved preference</small></span>
			</div>
			<Branches count={2} converge />
			<div className="review-line">Reviewer &amp; Critic agents <span>Check the changes</span></div>
			<div className="signoff">You sign off on the merge</div>
		</figure>
	);
}

function AccuracyGrid({ label, value }: { label: string; value: number }) {
	return (
		<div className="accuracy-series">
			<span>{label}</span>
			<strong>{value}%</strong>
			<div className="dot-grid" aria-hidden="true">
				{Array.from({ length: 100 }, (_, i) => <i key={i} className={i < value ? "filled" : ""} />)}
			</div>
		</div>
	);
}

export function AccuracyChart() {
	return (
		<figure className="visual accuracy">
			<figcaption>A/B test prediction accuracy</figcaption>
			<div className="accuracy-pair">
				<AccuracyGrid label="Human benchmark" value={46} />
				<AccuracyGrid label="Spiralyze model" value={65} />
			</div>
			<p>The model led by <strong>19 percentage points</strong>.</p>
		</figure>
	);
}
