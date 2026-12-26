import { track } from "./analytics";
import { AnalyticsChoice } from "./components/AnalyticsChoice";
import { ForgeFlow, AccuracyChart } from "./components/ProjectDemos";
import { useEffect, useState } from "react";
import { OrganizationLogo } from "./components/OrganizationLogo";
import { ResumeIndex } from "./components/ResumeIndex";

function SignalField() {
	return (
		<svg className="signal" viewBox="0 0 1200 480" preserveAspectRatio="none" aria-hidden="true">
			{Array.from({ length: 94 }, (_, row) => {
				const points = Array.from({ length: 181 }, (_, col) => {
					const x = col / 180;
					const depth = row / 93;
					const curve = Math.sin(x * 9 - depth * 3) * 65 + Math.cos(x * 15 + depth * 5) * 36;
					return (x * 1200).toFixed(1) + "," + (105 + 340 * depth + curve + 58 * Math.sin(x * 4 + depth * 2)).toFixed(1);
				});
				return <polyline key={row} points={points.join(" ")} fill="none" stroke="currentColor" strokeWidth=".85" />;
			})}
		</svg>
	);
}

// GTA VI replay from kul.db, storyline 16, with illustrative Musk and player posts.
const perspectives = [
	{
		label: "Studio",
		author: "RockstarGames",
		name: "Rockstar Games",
		image: "RockstarGames.jpg",
		text: "Grand Theft Auto VI will now launch in late 2027. We thank our players for their patience and assure everyone that the extra time is dedicated to delivering the experience you expect.",
		replies: 2309,
		reposts: 2545,
		likes: 23182,
	},
	{
		label: "Public figure",
		reaction: "…the first person to play GTA VI might be on Mars.",
		author: "elonmusk",
		name: "Elon Musk",
		image: "elonmusk.jpg",
		text: "At this rate the first person to play GTA VI might be on Mars. Hope the download works there.",
		illustrative: true,
		replies: 4218,
		reposts: 18640,
		likes: 215308,
	},
	{
		label: "Press",
		reaction: "Grand Theft Auto 6 delay sparks heated debate…",
		author: "CNN",
		name: "CNN",
		image: "CNN.jpg",
		text: "Grand Theft Auto 6 delay sparks heated debate over digital distribution and consumer rights.",
		replies: 7831,
		reposts: 15260,
		likes: 94462,
	},
	{
		label: "Player",
		reaction: "see you all at the next delay",
		author: "college_zoe",
		name: "zoe",
		image: "college_zoe.jpg",
		text: "updated my calendar invite. see you all at the next delay",
		replies: 2,
		reposts: 7,
		likes: 43,
		illustrative: true,
	},
];

const nodes = perspectives.map((post, index) => ({
	...post,
	x: [200, 70, 200, 330][index],
	y: [52, 111, 131, 111][index],
}));

function ReactionNetwork() {
	return (
		<div className="reaction-network" aria-hidden="true">
			<svg viewBox="0 0 400 184">
				<defs>
					<clipPath id="profile-circle"><circle r="21" /></clipPath>
				</defs>
				{[0, 1].map(i => (
					<circle key={i} className="ripple" cx="200" cy="52" r="24" style={{ animationDelay: i * .38 + "s" }} />
				))}
				{nodes.slice(1).map(({ label, x, y }) => (
					<path key={label} className="reaction-link" d={`M200 52 Q${x} 52 ${x} ${y}`} pathLength="1" />
				))}
				{nodes.map(({ label, name, image, x, y }, i) => {
					return (
						<g key={label} data-static={label === "Public figure"} transform={`translate(${x} ${y})`}>
							<g className="reaction-node" style={{ animationDelay: i ? .5 + i * .16 + "s" : "0s" }}>
								<circle r="24" fill="white" stroke="#adb9ed" />
								<image href={import.meta.env.BASE_URL + "tangents/" + image} x="-21" y="-21" width="42" height="42" clipPath="url(#profile-circle)" />
								<text y={i ? 41 : -32} textAnchor="middle">{name}</text>
							</g>
						</g>
					);
				})}
			</svg>
		</div>
	);
}

const tweetRevealMs = 4450;

function ReactionFeed() {
	return (
		<div className="reaction-feed" aria-hidden="true">
			{perspectives.slice(1).map(({ label, name, author, reaction, image }, index) => (
				<div key={author} className="reaction-preview" data-static={label === "Public figure"}
					style={{ animationDelay: index * .6 + "s" }}>
					<img className="avatar" src={import.meta.env.BASE_URL + "tangents/" + image} alt="" />
					<div>
						<div className="reaction-byline"><strong>{name}</strong> @{author}</div>
						{reaction}
					</div>
				</div>
			))}
		</div>
	);
}

function TweetStats({ post, countUp }: { post: typeof perspectives[number]; countUp: boolean }) {
	const [progress, setProgress] = useState(0);
	useEffect(() => {
		if (!countUp) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setProgress(1);
			return;
		}
		const delay = 250;
		const start = performance.now() + delay;
		let frame = 0;
		function tick(now: number) {
			const t = Math.min(1, Math.max(0, (now - start) / 750));
			setProgress(1 - (1 - t) ** 3);
			if (t < 1) frame = requestAnimationFrame(tick);
		}
		const timer = window.setTimeout(() => { frame = requestAnimationFrame(tick); }, delay);
		return () => { clearTimeout(timer); cancelAnimationFrame(frame); };
	}, [countUp]);

	return (
		<div className="tweet-stats">
			{(["replies", "reposts", "likes"] as const).map(label => (
				<span key={label}>
					<b>{countUp ? <span className="rolling-count" aria-hidden="true">{Math.round(post[label] * progress).toLocaleString("en-US")}</span> : null}
						<span className={countUp ? "final-count" : undefined}>{post[label].toLocaleString("en-US")}</span>
					</b> {label}
				</span>
			))}
		</div>
	);
}

function StoryWindow({ active }: { active: boolean }) {
	const [choice, setChoice] = useState<number | null>(null);
	const [phase, setPhase] = useState<"network" | "feed" | "tweets">(() =>
		active && window.matchMedia("(prefers-reduced-motion: no-preference)").matches ? "network" : "tweets"
	);
	useEffect(() => {
		if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const feed = window.setTimeout(() => setPhase("feed"), 1500);
		const end = window.setTimeout(() => setPhase("tweets"), tweetRevealMs);
		return () => { clearTimeout(feed); clearTimeout(end); };
	}, [active]);
	const selected = choice ?? 0;
	const previewing = phase !== "tweets";
	const perspective = perspectives[selected];
	return (
		<>
			<span className="window-label">Tangents / {perspective.illustrative ? "Fictional example" : previewing ? "Simulated reactions" : "Recorded simulation"}</span>
			<div className="story">
				<div className="story-stage" data-phase={phase}>
					{active && <ReactionNetwork />}
					{active && phase !== "network" && <ReactionFeed />}
					<div className="story-reader" inert={previewing}>
						<div className="post">
							<small>What-if scenario</small>
							<p>What if GTA VI got delayed again?</p>
							<div className="choices" role="group" aria-label="Choose a simulated perspective">
								{perspectives.map((item, index) => (
									<button
										key={item.label}
										type="button"
										aria-pressed={selected === index}
										onClick={() => {
											if (selected !== index) track("perspective_" + item.label.toLowerCase().replace(" ", "_"));
											setChoice(index);
										}}
									>
										{item.label}
									</button>
								))}
							</div>
						</div>
						<div className="tweet-stack" aria-live="polite">
							{perspectives.map((post, index) => (
								<article className="origin tweet" key={post.author} data-static={post.label === "Public figure"} aria-hidden={selected !== index}>
									<img className="avatar" src={import.meta.env.BASE_URL + "tangents/" + post.image} alt="" />
									<div>
										<strong>{post.name}</strong>
										<small className="handle">@{post.author}</small>
										<p>{post.text}</p>
										<TweetStats post={post} countUp={active && !previewing && choice === null && index === 0} />
									</div>
								</article>
							))}
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

const projects = [
	{ event: "select_tangents", name: "Tangents", Visual: StoryWindow },
	{ event: "select_forge", name: "Forge", Visual: ForgeFlow },
	{ event: "select_ab_prediction", name: "A/B test prediction system", shortName: "A/B prediction", Visual: AccuracyChart },
];

function Showcase() {
	const [active, setActive] = useState(projects[0].name);
	return (
		<div className="window">
			<SignalField />
			<div className="switcher" role="group" aria-label="Featured project">
				{projects.map(({ name: project, shortName, event }) => (
					<button key={project} aria-pressed={active === project} onClick={() => {
						if (active !== project) track(event);
						setActive(project);
					}}>
						{shortName ? (
							<>
								<span className="full-name">{project}</span>
								<span className="short-name">{shortName}</span>
							</>
						) : project}
					</button>
				))}
			</div>
			<div className="demo-content">
				{projects.map(({ name, Visual }) => (
					<div className="project-visual" key={name} aria-hidden={active !== name} inert={active !== name}>
						<Visual key={Visual === StoryWindow && active === name ? "replay" : name} active={active === name} />
					</div>
				))}
			</div>
		</div>
	);
}

export default function App() {
	return (
		<div className="page">
			<a className="skip" href="#work">
				Skip to work
			</a>
			<header>
				<a className="mark" href="#top" aria-label="Adhvaith Kuldeep, home">
					ak<span>.</span>
				</a>
				<nav aria-label="Main navigation">
					<a href="#work">Work</a>
					<a href="#about">About</a>
					<a href="#experience">Résumé</a>
				</nav>
			</header>
			<main id="top">
				<section className="intro" aria-label="Introduction">
					<h1>
						Adhvaith Kuldeep<span>.</span>
					</h1>
					<div className="intro-line">
						<p>CS grad student & software engineer working with AI and systems.</p>
						<span>New York, NY</span>
					</div>
				</section>
				<section id="work" aria-label="Selected work">
					<Showcase />
					<div className="project">
						<div>
							<small>Social simulation · HackPrinceton winner · Fall 2026</small>
							<h2>Tangents</h2>
						</div>
						<div>
							<h3>You’re the only real person in this feed.</h3>
							<p>
								We built a social network with 150+ AI personas, from celebrities, streamers, and news outlets to everyday users. Drop a
								headline into the feed and follow the story through news reports, hot takes, and reply threads.
							</p>
							<details onToggle={e => { if (e.currentTarget.open) track("expand_tangents"); }}>
								<summary>Explore Tangents</summary>
								<p>
									We built a two-tier engine for the simulation. A Director shapes stories over several days while Crowd agents write replies
									and memes. The story map keeps those branches connected to their origins.
								</p>
								<a onClick={() => track("devpost_click")} href="https://devpost.com/software/tangents-6xezla" target="_blank" rel="noopener noreferrer">
									View project on Devpost
								</a>{" "}
								·{" "}
								<a onClick={() => track("tangents_source_click")} href="https://github.com/adhvaith-kul/tangents" target="_blank" rel="noopener noreferrer">
									Source code
								</a>
							</details>
						</div>
					</div>
					<div className="project">
						<div>
							<small>Multi-agent orchestration</small>
							<h2>Forge</h2>
						</div>
						<div>
							<h3>Agent orchestration for software development</h3>
							<p>
								Describe what you want to build. Work with the Product Lead, Tech Lead, and Designer agents to define the requirements,
								architecture, and interface. Once you approve the plan, developer agents implement it in parallel. The Reviewer and Critic
								check their work before you sign off on the merge.
							</p>
							<p>Choose a different model for each agent through LLM provider APIs or coding CLIs.</p>
							<details onToggle={e => { if (e.currentTarget.open) track("expand_forge"); }}>
								<summary>How Forge manages context and tools</summary>
								<p>
									Forge saves approved decisions in a shared Blueprint. Each new session starts with a brief you can inspect, including
									pinned requirements and references to relevant logs. Agents can search those logs for specific lines, edit code in
									isolated Git worktrees, and run tests using the tools available to their role.
								</p>
								<a onClick={() => track("forge_source_click")} href="https://github.com/adhvaith-kul/forge" target="_blank" rel="noopener noreferrer">Source code</a>
							</details>
						</div>
					</div>
					<div className="project research">
						<div>
							<small className="org-line">
								<OrganizationLogo organization="spiralyze" />
								Spiralyze · Research · 2025
							</small>
							<h2>
								A/B test prediction system
							</h2>
						</div>
						<div>
							<h3>Which page would win the A/B test?</h3>
							<p>We built a model that compares two versions of a web page using their layout, copy, and structure.</p>
							<figure>
								<figcaption>Prediction accuracy</figcaption>
								{[
									["Model", 65],
									["Human benchmark", 46],
								].map(([label, value]) => (
									<div className="bar-row" key={label}>
										<span>{label}</span>
										<div className="track">
											<i style={{ width: value + "%" }} />
										</div>
										<b>{value}%</b>
									</div>
								))}
							</figure>
							<details onToggle={e => { if (e.currentTarget.open) track("expand_ab_prediction"); }}>
								<summary>Read the research brief</summary>
								<p>
									A Vision Transformer encodes each screenshot. Text extracted with OCR and structured page metadata supply additional
									context. Fusion gates combine these signals before a Siamese network compares the variants.
								</p>
								<p>The research was accepted at CODE@MIT 2025.</p>
							</details>
						</div>
					</div>
				</section>
				<ResumeIndex />
				<section id="about" className="project">
					<div>
						<small>About</small>
						<h2>
							Adhvaith,
							<br />
							<em>briefly.</em>
						</h2>
					</div>
					<div>
						<p>
							I’m pursuing an M.S. in Computer Science at NYU Courant. At Spiralyze, I built prediction models, search tools, and AI enabled
							tools and automation for teams running experiments.
						</p>
						<a onClick={() => track("email_click")} href="mailto:ak12733@nyu.edu">ak12733@nyu.edu</a>
					</div>
				</section>
			</main>
			<footer>
				<span>Adhvaith Kuldeep</span>
				<AnalyticsChoice />
				<nav aria-label="Profile links">
					<a onClick={() => track("github_click")} href="https://github.com/adhvaith-kul" target="_blank" rel="noopener noreferrer">
						GitHub
					</a>
					<a onClick={() => track("linkedin_click")} href="https://www.linkedin.com/in/adhvaith-kuldeep" target="_blank" rel="noopener noreferrer">
						LinkedIn
					</a>
				</nav>
			</footer>
		</div>
	);
}

