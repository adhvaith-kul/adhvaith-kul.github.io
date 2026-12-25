import { ForgeFlow, AccuracyChart } from "./components/ProjectDemos";
import { useState } from "react";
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

function StoryWindow() {
	const [selected, setSelected] = useState(0);
	const perspective = perspectives[selected];
	return (
		<>
			<span className="window-label">Tangents / {perspective.illustrative ? "Fictional example" : "Recorded simulation"}</span>
			<div className="story">
				<div className="post">
					<small>What-if scenario</small>
					<p>What if GTA VI got delayed again?</p>
					<div className="choices" role="group" aria-label="Choose a simulated perspective">
						{perspectives.map((item, index) => (
							<button
								key={item.label}
								type="button"
								aria-pressed={selected === index}
								onClick={() => setSelected(index)}
							>
								{item.label}
							</button>
						))}
					</div>
				</div>
				<div className="tweet-stack" aria-live="polite">
					{perspectives.map((post, index) => (
						<article className="origin tweet" key={post.author} aria-hidden={selected !== index}>
							<img className="avatar" src={import.meta.env.BASE_URL + "tangents/" + post.image} alt="" />
							<div>
								<strong>{post.name}</strong>
								<small className="handle">@{post.author}</small>
								<p>{post.text}</p>
								<div className="tweet-stats">
									{[
										[post.replies, "replies"],
										[post.reposts, "reposts"],
										[post.likes, "likes"],
									].map(([value, label]) => (
										<span key={label}>
											<b>{Number(value).toLocaleString("en-US")}</b> {label}
										</span>
									))}
								</div>
							</div>
						</article>
					))}
				</div>
			</div>
		</>
	);
}

const projects = [
	{ name: "Tangents", Visual: StoryWindow },
	{ name: "Forge", Visual: ForgeFlow },
	{ name: "A/B test prediction system", shortName: "A/B prediction", Visual: AccuracyChart },
];

function Showcase() {
	const [active, setActive] = useState(projects[0].name);
	return (
		<div className="window">
			<SignalField />
			<div className="switcher" role="group" aria-label="Featured project">
				{projects.map(({ name: project, shortName }) => (
					<button key={project} aria-pressed={active === project} onClick={() => setActive(project)}>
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
						<Visual />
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
							<details>
								<summary>Explore Tangents</summary>
								<p>
									We built a two-tier engine for the simulation. A Director shapes stories over several days while Crowd agents write replies
									and memes. The story map keeps those branches connected to their origins.
								</p>
								<a href="https://devpost.com/software/tangents-6xezla" target="_blank" rel="noopener noreferrer">
									View project on Devpost
								</a>{" "}
								·{" "}
								<a href="https://github.com/adhvaith-kul/tangents" target="_blank" rel="noopener noreferrer">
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
							<details>
								<summary>How Forge manages context and tools</summary>
								<p>
									Forge saves approved decisions in a shared Blueprint. Each new session starts with a brief you can inspect, including
									pinned requirements and references to relevant logs. Agents can search those logs for specific lines, edit code in
									isolated Git worktrees, and run tests using the tools available to their role.
								</p>
								<a href="https://github.com/adhvaith-kul/forge" target="_blank" rel="noopener noreferrer">Source code</a>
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
							<details>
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
						<a href="mailto:ak12733@nyu.edu">ak12733@nyu.edu</a>
					</div>
				</section>
			</main>
			<footer>
				<span>Adhvaith Kuldeep</span>
				<nav aria-label="Profile links">
					<a href="https://github.com/adhvaith-kul" target="_blank" rel="noopener noreferrer">
						GitHub
					</a>
					<a href="https://www.linkedin.com/in/adhvaith-kuldeep" target="_blank" rel="noopener noreferrer">
						LinkedIn
					</a>
				</nav>
			</footer>
		</div>
	);
}

