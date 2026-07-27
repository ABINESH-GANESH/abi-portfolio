import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Award, BookOpen, Code2, Database, Download, Facebook, Github, GraduationCap, Instagram, Linkedin, Mail, MapPin, Menu, Moon, Phone, Send, Server, Sparkles, Sun, X } from "lucide-react";
import "@emailjs/browser";
var profile_asset_default = {
	version: 1,
	asset_id: "69b0c2c2-8461-4d26-a0cb-3b6a751b457a",
	project_id: "9f4edbd4-ec0e-4f8d-a105-27597fb1d989",
	url: "/__l5e/assets-v1/69b0c2c2-8461-4d26-a0cb-3b6a751b457a/profile.jpeg",
	r2_key: "a/v1/9f4edbd4-ec0e-4f8d-a105-27597fb1d989/69b0c2c2-8461-4d26-a0cb-3b6a751b457a/profile.jpeg",
	original_filename: "profile.jpeg",
	size: 64364,
	content_type: "image/jpeg",
	created_at: "2026-07-27T11:02:07Z"
};
//#endregion
//#region src/components/portfolio/data.ts
var profile = {
	name: "Abinesh K",
	title: "Web Developer & Designer",
	tagline: "Full-stack craftsman building fast, elegant products with Java, Spring Boot & modern web.",
	location: "Chennai, India",
	email: "abineshganesh01@gmail.com",
	phone: "+91 7305192409",
	github: "https://github.com/exampleadams",
	linkedin: "https://linkedin.com/in/abinesh-k",
	instagram: "https://instagram.com/",
	facebook: "https://facebook.com/",
	leetcode: "https://leetcode.com/",
	hackerrank: "https://hackerrank.com/",
	codechef: "https://codechef.com/"
};
var about = `Motivated and passionate Web Developer and Designer with a strong foundation in front-end and back-end technologies. Experienced in shipping mini full-stack projects using Java, Spring Boot and modern web technologies. I care about performance, accessibility, and pixel-precise design — and I love turning complex ideas into simple, delightful interfaces.`;
var skills = [
	{
		name: "JavaScript",
		level: 88,
		cat: "Frontend"
	},
	{
		name: "HTML & CSS",
		level: 95,
		cat: "Frontend"
	},
	{
		name: "React",
		level: 82,
		cat: "Frontend"
	},
	{
		name: "Java",
		level: 90,
		cat: "Backend"
	},
	{
		name: "Spring Boot",
		level: 78,
		cat: "Backend"
	},
	{
		name: "MySQL",
		level: 85,
		cat: "Database"
	},
	{
		name: "REST APIs",
		level: 84,
		cat: "Backend"
	},
	{
		name: "Git",
		level: 80,
		cat: "Tools"
	},
	{
		name: "OOP / DBMS",
		level: 88,
		cat: "CS"
	}
];
var projects = [
	{
		title: "Smart Hospital Booking & Queue System",
		desc: "Web-based hospital appointment booking and live queue management with role-based access and REST APIs.",
		tags: [
			"Java",
			"Spring Boot",
			"MySQL",
			"REST"
		],
		color: "from-cyan-400/40 to-fuchsia-500/40"
	},
	{
		title: "Online Examination & Evaluation",
		desc: "Full-stack platform for conducting online exams — student login, timed tests, automatic result calculation and analytics.",
		tags: [
			"Java",
			"J2EE",
			"MySQL",
			"JS"
		],
		color: "from-amber-400/40 to-rose-500/40"
	},
	{
		title: "Portfolio Universe",
		desc: "This site — 3D interactive hero, glassmorphism system, particle field and physics-based micro-interactions.",
		tags: [
			"React",
			"Three.js",
			"Framer Motion"
		],
		color: "from-emerald-400/40 to-cyan-500/40"
	},
	{
		title: "DevBoard Analytics",
		desc: "A minimal analytics dashboard for indie devs with real-time charts and dark-first aesthetics.",
		tags: [
			"React",
			"Recharts",
			"Tailwind"
		],
		color: "from-indigo-400/40 to-purple-500/40"
	}
];
var timeline = [
	{
		kind: "Education",
		when: "2022 — 2026",
		title: "B.E. Computer Science & Engineering",
		place: "TJS Engineering College",
		desc: "Foundation in programming, web technologies, DBMS and software engineering practices."
	},
	{
		kind: "Training",
		when: "2024",
		title: "Full-Stack Web Development Training",
		place: "Apollo Institute, Chennai",
		desc: "Hands-on full-stack build sprints across frontend, backend and databases."
	},
	{
		kind: "Certification",
		when: "2024",
		title: "Full-Stack Certification",
		place: "Scholar Hat",
		desc: "End-to-end full-stack curriculum covering React, Node and cloud basics."
	},
	{
		kind: "Certification",
		when: "2023",
		title: "Web Development Certification",
		place: "Infosys Springboard",
		desc: "Core web fundamentals, responsive design and modern JavaScript."
	}
];
var certifications = [
	{
		name: "Full-Stack Web Development",
		org: "Scholar Hat",
		year: "2024"
	},
	{
		name: "Web Development",
		org: "Infosys Springboard",
		year: "2024"
	},
	{
		name: "Full-Stack Training",
		org: "Apollo Institute",
		year: "2024"
	}
];
var articles = [
	{
		title: "Designing Glassmorphism that doesn't feel dated",
		excerpt: "A pragmatic take on translucency, contrast and motion in 2026.",
		read: "6 min read"
	},
	{
		title: "Java + Spring Boot for the impatient",
		excerpt: "Ship your first production-grade REST API in a single afternoon.",
		read: "8 min read"
	},
	{
		title: "Micro-interactions that increase perceived speed",
		excerpt: "Loading states, optimistic UI and motion cues — with real numbers.",
		read: "5 min read"
	}
];
var codingProfiles = [
	{
		name: "GitHub",
		handle: "@exampleadams",
		url: "https://github.com/exampleadams",
		stat: "40+ repos"
	},
	{
		name: "LeetCode",
		handle: "@abinesh_k",
		url: "https://leetcode.com/",
		stat: "250+ solved"
	},
	{
		name: "HackerRank",
		handle: "@abinesh_k",
		url: "https://hackerrank.com/",
		stat: "5⭐ Java"
	},
	{
		name: "CodeChef",
		handle: "@abinesh_k",
		url: "https://codechef.com/",
		stat: "3⭐ coder"
	}
];
//#endregion
//#region src/components/portfolio/ClientFX.tsx
function CustomCursor() {
	const dotRef = useRef(null);
	const ringRef = useRef(null);
	useEffect(() => {
		if (window.matchMedia("(hover: none)").matches) return;
		document.body.classList.add("custom-cursor");
		let x = window.innerWidth / 2, y = window.innerHeight / 2;
		let rx = x, ry = y;
		const onMove = (e) => {
			x = e.clientX;
			y = e.clientY;
		};
		const onDown = () => ringRef.current?.style.setProperty("transform", `translate(-50%,-50%) scale(0.7)`);
		const onUp = () => ringRef.current?.style.setProperty("transform", `translate(-50%,-50%) scale(1)`);
		window.addEventListener("mousemove", onMove);
		window.addEventListener("mousedown", onDown);
		window.addEventListener("mouseup", onUp);
		let raf = 0;
		const tick = () => {
			rx += (x - rx) * .18;
			ry += (y - ry) * .18;
			if (dotRef.current) dotRef.current.style.transform = `translate(${x}px, ${y}px)`;
			if (ringRef.current) ringRef.current.style.left = `${rx}px`, ringRef.current.style.top = `${ry}px`;
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener("mousemove", onMove);
			window.removeEventListener("mousedown", onDown);
			window.removeEventListener("mouseup", onUp);
			document.body.classList.remove("custom-cursor");
		};
	}, []);
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
		ref: dotRef,
		className: "pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block",
		children: /* @__PURE__ */ jsx("div", {
			className: "h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--neon)]",
			style: { boxShadow: "0 0 12px var(--neon)" }
		})
	}), /* @__PURE__ */ jsx("div", {
		ref: ringRef,
		className: "pointer-events-none fixed z-[9998] hidden md:block h-9 w-9 rounded-full border border-[var(--neon)]/60",
		style: {
			transform: "translate(-50%,-50%)",
			transition: "transform .18s ease-out"
		}
	})] });
}
function LoadingScreen() {
	const [gone, setGone] = useState(false);
	const [hide, setHide] = useState(false);
	useEffect(() => {
		const t1 = setTimeout(() => setHide(true), 1200);
		const t2 = setTimeout(() => setGone(true), 1800);
		return () => {
			clearTimeout(t1);
			clearTimeout(t2);
		};
	}, []);
	if (gone) return null;
	return /* @__PURE__ */ jsx("div", {
		className: `fixed inset-0 z-[10000] grid place-items-center bg-background transition-opacity duration-500 ${hide ? "opacity-0 pointer-events-none" : "opacity-100"}`,
		children: /* @__PURE__ */ jsxs("div", {
			className: "text-center",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "relative mx-auto h-20 w-20",
				children: [
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 rounded-full border-2 border-[var(--neon)]/30" }),
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 rounded-full border-t-2 border-[var(--neon)] animate-spin" }),
					/* @__PURE__ */ jsx("div", {
						className: "absolute inset-2 rounded-full border-t-2 border-[var(--neon-2)] animate-spin",
						style: {
							animationDirection: "reverse",
							animationDuration: "1.2s"
						}
					})
				]
			}), /* @__PURE__ */ jsx("p", {
				className: "mt-6 font-display text-lg text-gradient",
				children: "Crafting the experience…"
			})]
		})
	});
}
var ParticlesInner = lazy(async () => {
	const [{ Particles }, { tsParticles }, { loadSlim }] = await Promise.all([
		import("@tsparticles/react"),
		import("@tsparticles/engine"),
		import("@tsparticles/slim")
	]);
	await loadSlim(tsParticles);
	return { default: function P() {
		return /* @__PURE__ */ jsx(Particles, {
			id: "tsparticles",
			options: {
				fullScreen: { enable: false },
				background: { color: "transparent" },
				fpsLimit: 60,
				particles: {
					number: {
						value: 55,
						density: { enable: true }
					},
					color: { value: [
						"#67e8f9",
						"#c084fc",
						"#fde68a"
					] },
					links: {
						enable: true,
						color: "#67e8f9",
						opacity: .15,
						distance: 130
					},
					move: {
						enable: true,
						speed: .8,
						outModes: { default: "out" }
					},
					opacity: { value: .5 },
					size: { value: {
						min: 1,
						max: 2.5
					} }
				},
				detectRetina: true
			},
			className: "absolute inset-0 h-full w-full"
		});
	} };
});
function ParticlesField() {
	const [mounted, setMounted] = useState(false);
	useEffect(() => setMounted(true), []);
	if (!mounted) return null;
	return /* @__PURE__ */ jsx(Suspense, {
		fallback: null,
		children: /* @__PURE__ */ jsx(ParticlesInner, {})
	});
}
var ThreeScene = lazy(async () => {
	const { Canvas } = await import("@react-three/fiber");
	const { Float, MeshDistortMaterial, Sphere, Icosahedron, Environment } = await import("@react-three/drei");
	return { default: function Scene() {
		return /* @__PURE__ */ jsxs(Canvas, {
			camera: {
				position: [
					0,
					0,
					4
				],
				fov: 45
			},
			dpr: [1, 2],
			children: [
				/* @__PURE__ */ jsx("ambientLight", { intensity: .4 }),
				/* @__PURE__ */ jsx("directionalLight", {
					position: [
						5,
						5,
						5
					],
					intensity: 1.2,
					color: "#67e8f9"
				}),
				/* @__PURE__ */ jsx("directionalLight", {
					position: [
						-5,
						-3,
						2
					],
					intensity: .8,
					color: "#c084fc"
				}),
				/* @__PURE__ */ jsx(Float, {
					speed: 1.4,
					rotationIntensity: 1.2,
					floatIntensity: 1.6,
					children: /* @__PURE__ */ jsx(Sphere, {
						args: [
							1.15,
							96,
							96
						],
						children: /* @__PURE__ */ jsx(MeshDistortMaterial, {
							color: "#7dd3fc",
							distort: .45,
							speed: 2,
							roughness: .15,
							metalness: .7
						})
					})
				}),
				/* @__PURE__ */ jsx(Float, {
					speed: 2,
					rotationIntensity: 2,
					floatIntensity: 2,
					position: [
						1.7,
						1.1,
						-.5
					],
					children: /* @__PURE__ */ jsx(Icosahedron, {
						args: [.35, 0],
						children: /* @__PURE__ */ jsx("meshStandardMaterial", {
							color: "#c084fc",
							wireframe: true
						})
					})
				}),
				/* @__PURE__ */ jsx(Float, {
					speed: 1.8,
					rotationIntensity: 1.5,
					floatIntensity: 2,
					position: [
						-1.9,
						-1,
						-.3
					],
					children: /* @__PURE__ */ jsx(Icosahedron, {
						args: [.25, 0],
						children: /* @__PURE__ */ jsx("meshStandardMaterial", {
							color: "#fde68a",
							wireframe: true
						})
					})
				}),
				/* @__PURE__ */ jsx(Environment, { preset: "night" })
			]
		});
	} };
});
function HeroThree() {
	const [mounted, setMounted] = useState(false);
	useEffect(() => setMounted(true), []);
	if (!mounted) return /* @__PURE__ */ jsx("div", { className: "h-full w-full" });
	return /* @__PURE__ */ jsx(Suspense, {
		fallback: /* @__PURE__ */ jsx("div", { className: "h-full w-full animate-pulse-glow rounded-full bg-[var(--neon)]/10" }),
		children: /* @__PURE__ */ jsx(ThreeScene, {})
	});
}
//#endregion
//#region src/routes/index.tsx?tsr-split=component
function GlassCard({ className = "", children, ...p }) {
	return /* @__PURE__ */ jsx("div", {
		className: `glass rounded-2xl ${className}`,
		...p,
		children
	});
}
function SectionTitle({ eyebrow, title, sub }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "mx-auto max-w-3xl text-center",
		children: [
			/* @__PURE__ */ jsx(motion.p, {
				initial: {
					opacity: 0,
					y: 12
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: {
					once: true,
					margin: "-80px"
				},
				transition: { duration: .5 },
				className: "mb-3 inline-block rounded-full border border-border/60 bg-white/5 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground",
				children: eyebrow
			}),
			/* @__PURE__ */ jsx(motion.h2, {
				initial: {
					opacity: 0,
					y: 16
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: {
					once: true,
					margin: "-80px"
				},
				transition: {
					duration: .6,
					delay: .05
				},
				className: "font-display text-4xl font-semibold sm:text-5xl md:text-6xl",
				children: title
			}),
			sub && /* @__PURE__ */ jsx(motion.p, {
				initial: { opacity: 0 },
				whileInView: { opacity: 1 },
				viewport: { once: true },
				transition: {
					duration: .6,
					delay: .15
				},
				className: "mt-4 text-base text-muted-foreground sm:text-lg",
				children: sub
			})
		]
	});
}
function Nav({ theme, toggleTheme }) {
	const [open, setOpen] = useState(false);
	const items = [
		["About", "#about"],
		["Skills", "#skills"],
		["Projects", "#projects"],
		["Journey", "#journey"],
		["Articles", "#articles"],
		["Contact", "#contact"]
	];
	return /* @__PURE__ */ jsxs(motion.header, {
		initial: {
			y: -30,
			opacity: 0
		},
		animate: {
			y: 0,
			opacity: 1
		},
		transition: { duration: .6 },
		className: "fixed inset-x-0 top-0 z-50 px-4 pt-4",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "glass-strong mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-3",
			children: [
				/* @__PURE__ */ jsxs("a", {
					href: "#top",
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ jsx("div", {
						className: "grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[var(--neon)] to-[var(--neon-2)] font-display text-sm font-bold text-black",
						children: "A"
					}), /* @__PURE__ */ jsxs("span", {
						className: "font-display text-sm font-semibold tracking-wide",
						children: ["Abinesh", /* @__PURE__ */ jsx("span", {
							className: "text-[var(--neon)]",
							children: "."
						})]
					})]
				}),
				/* @__PURE__ */ jsx("nav", {
					className: "hidden gap-1 md:flex",
					children: items.map(([label, href]) => /* @__PURE__ */ jsx("a", {
						href,
						className: "relative rounded-full px-4 py-1.5 text-sm text-muted-foreground transition hover:text-foreground",
						children: label
					}, href))
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ jsx("button", {
							onClick: toggleTheme,
							"aria-label": "Toggle theme",
							className: "grid h-9 w-9 place-items-center rounded-full border border-border/60 bg-white/5 transition hover:bg-white/10",
							children: theme === "dark" ? /* @__PURE__ */ jsx(Sun, { className: "h-4 w-4" }) : /* @__PURE__ */ jsx(Moon, { className: "h-4 w-4" })
						}),
						/* @__PURE__ */ jsx("a", {
							href: "#contact",
							className: "hidden rounded-full bg-gradient-to-r from-[var(--neon)] to-[var(--neon-2)] px-4 py-2 text-sm font-medium text-black shadow-[0_0_24px_var(--neon)]/40 transition hover:brightness-110 sm:inline-flex",
							children: "Let's talk"
						}),
						/* @__PURE__ */ jsx("button", {
							onClick: () => setOpen((v) => !v),
							className: "grid h-9 w-9 place-items-center rounded-full border border-border/60 bg-white/5 md:hidden",
							children: open ? /* @__PURE__ */ jsx(X, { className: "h-4 w-4" }) : /* @__PURE__ */ jsx(Menu, { className: "h-4 w-4" })
						})
					]
				})
			]
		}), open && /* @__PURE__ */ jsx("div", {
			className: "glass-strong mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl p-2 md:hidden",
			children: items.map(([label, href]) => /* @__PURE__ */ jsx("a", {
				href,
				onClick: () => setOpen(false),
				className: "block rounded-xl px-4 py-3 text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground",
				children: label
			}, href))
		})]
	});
}
function Hero() {
	const words = "Design. Build. Ship.".split(" ");
	const { scrollYProgress } = useScroll();
	const y = useTransform(scrollYProgress, [0, .3], [0, -80]);
	return /* @__PURE__ */ jsxs("section", {
		id: "top",
		className: "relative overflow-hidden pt-32 pb-24 sm:pt-40",
		children: [
			/* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-0 grad-hero-bg" }),
			/* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-0 grid-bg opacity-60" }),
			/* @__PURE__ */ jsx("div", {
				className: "pointer-events-none absolute inset-0",
				children: /* @__PURE__ */ jsx(ParticlesField, {})
			}),
			/* @__PURE__ */ jsxs(motion.div, {
				style: { y },
				className: "relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr]",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsxs(motion.div, {
						initial: {
							opacity: 0,
							y: 12
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: { delay: .2 },
						className: "mb-5 inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/5 px-3 py-1 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ jsxs("span", {
							className: "relative flex h-2 w-2",
							children: [/* @__PURE__ */ jsx("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" }), /* @__PURE__ */ jsx("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-emerald-400" })]
						}), "Available for internships & freelance"]
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "font-display text-5xl font-semibold leading-[1.05] sm:text-6xl md:text-7xl",
						children: words.map((w, i) => /* @__PURE__ */ jsx(motion.span, {
							initial: {
								opacity: 0,
								y: 40
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								delay: .25 + i * .12,
								duration: .6,
								ease: [
									.2,
									.8,
									.2,
									1
								]
							},
							className: "mr-3 inline-block",
							children: /* @__PURE__ */ jsx("span", {
								className: i === 2 ? "text-gradient" : "",
								children: w
							})
						}, i))
					}),
					/* @__PURE__ */ jsxs(motion.p, {
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						transition: { delay: .9 },
						className: "mt-6 max-w-xl text-lg text-muted-foreground",
						children: [
							"Hi, I'm ",
							/* @__PURE__ */ jsx("span", {
								className: "text-foreground font-medium",
								children: profile.name
							}),
							" — a ",
							/* @__PURE__ */ jsx("span", {
								className: "text-foreground",
								children: profile.title.toLowerCase()
							}),
							". ",
							profile.tagline
						]
					}),
					/* @__PURE__ */ jsxs(motion.div, {
						initial: {
							opacity: 0,
							y: 10
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: { delay: 1.1 },
						className: "mt-8 flex flex-wrap items-center gap-3",
						children: [
							/* @__PURE__ */ jsxs("a", {
								href: "#projects",
								className: "group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[var(--neon)] to-[var(--neon-2)] px-6 py-3 text-sm font-medium text-black glow-ring transition hover:brightness-110",
								children: [
									"View my work ",
									/* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" }),
									/* @__PURE__ */ jsx("span", { className: "pointer-events-none absolute inset-0 shine" })
								]
							}),
							/* @__PURE__ */ jsx("a", {
								href: "#contact",
								className: "rounded-full border border-border/60 bg-white/5 px-6 py-3 text-sm font-medium backdrop-blur transition hover:bg-white/10",
								children: "Contact me"
							}),
							/* @__PURE__ */ jsxs("a", {
								href: "/resume.pdf",
								download: true,
								className: "inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/5 px-6 py-3 text-sm font-medium backdrop-blur transition hover:bg-white/10",
								children: [/* @__PURE__ */ jsx(Download, { className: "h-4 w-4" }), " Resume"]
							})
						]
					}),
					/* @__PURE__ */ jsxs(motion.div, {
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						transition: { delay: 1.3 },
						className: "mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ jsxs("span", {
								className: "inline-flex items-center gap-2",
								children: [
									/* @__PURE__ */ jsx(MapPin, { className: "h-4 w-4" }),
									" ",
									profile.location
								]
							}),
							/* @__PURE__ */ jsxs("a", {
								href: `mailto:${profile.email}`,
								className: "inline-flex items-center gap-2 hover:text-foreground",
								children: [
									/* @__PURE__ */ jsx(Mail, { className: "h-4 w-4" }),
									" ",
									profile.email
								]
							}),
							/* @__PURE__ */ jsxs("a", {
								href: `tel:${profile.phone}`,
								className: "inline-flex items-center gap-2 hover:text-foreground",
								children: [
									/* @__PURE__ */ jsx(Phone, { className: "h-4 w-4" }),
									" ",
									profile.phone
								]
							})
						]
					})
				] }), /* @__PURE__ */ jsxs(motion.div, {
					initial: {
						opacity: 0,
						scale: .9
					},
					animate: {
						opacity: 1,
						scale: 1
					},
					transition: {
						delay: .4,
						duration: .8
					},
					className: "relative mx-auto aspect-square w-full max-w-md",
					children: [
						/* @__PURE__ */ jsx("div", { className: "absolute inset-0 rounded-full bg-gradient-to-br from-[var(--neon)]/30 via-[var(--neon-2)]/30 to-transparent blur-3xl" }),
						/* @__PURE__ */ jsx("div", {
							className: "relative h-full w-full animate-float-slow",
							children: /* @__PURE__ */ jsx(HeroThree, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "absolute -bottom-6 left-1/2 -translate-x-1/2 glass rounded-2xl px-4 py-2 text-xs text-muted-foreground",
							children: "interactive · drag & explore"
						})
					]
				})]
			})
		]
	});
}
function About() {
	return /* @__PURE__ */ jsx("section", {
		id: "about",
		className: "relative py-24 sm:py-32",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ jsx(SectionTitle, {
				eyebrow: "About",
				title: "Curious mind, quiet hands."
			}), /* @__PURE__ */ jsxs("div", {
				className: "mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]",
				children: [/* @__PURE__ */ jsxs(motion.div, {
					initial: {
						opacity: 0,
						y: 20
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-80px"
					},
					transition: { duration: .7 },
					className: "relative mx-auto w-full max-w-sm",
					children: [/* @__PURE__ */ jsx("div", { className: "absolute -inset-6 rounded-3xl bg-gradient-to-br from-[var(--neon)]/25 to-[var(--neon-2)]/25 blur-2xl" }), /* @__PURE__ */ jsxs("div", {
						className: "glass relative overflow-hidden rounded-3xl p-2",
						children: [/* @__PURE__ */ jsx("img", {
							src: profile_asset_default.url,
							alt: "Portrait of Abinesh K",
							className: "aspect-[3/4] w-full rounded-2xl object-cover",
							loading: "lazy"
						}), /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-2 rounded-2xl ring-1 ring-white/10" })]
					})]
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(motion.p, {
					initial: {
						opacity: 0,
						y: 20
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-80px"
					},
					transition: { duration: .7 },
					className: "text-lg leading-relaxed text-muted-foreground",
					children: about
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4",
					children: [
						{
							k: "4+",
							v: "Full-stack projects"
						},
						{
							k: "3",
							v: "Certifications"
						},
						{
							k: "250+",
							v: "DSA problems solved"
						},
						{
							k: "∞",
							v: "Cups of chai"
						}
					].map((s, i) => /* @__PURE__ */ jsx(motion.div, {
						initial: {
							opacity: 0,
							y: 20
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: {
							once: true,
							margin: "-80px"
						},
						transition: {
							duration: .5,
							delay: i * .08
						},
						children: /* @__PURE__ */ jsxs(GlassCard, {
							className: "p-4",
							children: [/* @__PURE__ */ jsx("div", {
								className: "font-display text-3xl font-semibold text-gradient",
								children: s.k
							}), /* @__PURE__ */ jsx("div", {
								className: "mt-1 text-xs text-muted-foreground",
								children: s.v
							})]
						})
					}, s.v))
				})] })]
			})]
		})
	});
}
function SkillBar({ name, level, delay = 0 }) {
	const ref = useRef(null);
	const inView = useInView(ref, {
		once: true,
		margin: "-60px"
	});
	return /* @__PURE__ */ jsxs("div", {
		ref,
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mb-2 flex items-center justify-between text-sm",
			children: [/* @__PURE__ */ jsx("span", {
				className: "font-medium",
				children: name
			}), /* @__PURE__ */ jsxs("span", {
				className: "text-muted-foreground",
				children: [level, "%"]
			})]
		}), /* @__PURE__ */ jsx("div", {
			className: "h-2 overflow-hidden rounded-full bg-white/5",
			children: /* @__PURE__ */ jsx(motion.div, {
				initial: { width: 0 },
				animate: inView ? { width: `${level}%` } : { width: 0 },
				transition: {
					duration: 1.2,
					delay,
					ease: [
						.2,
						.8,
						.2,
						1
					]
				},
				className: "h-full rounded-full bg-gradient-to-r from-[var(--neon)] via-[var(--neon-2)] to-[var(--neon-3)]",
				style: { boxShadow: "0 0 12px var(--neon)" }
			})
		})]
	});
}
function Skills() {
	return /* @__PURE__ */ jsx("section", {
		id: "skills",
		className: "relative py-24 sm:py-32",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ jsx(SectionTitle, {
				eyebrow: "Skills",
				title: "A stack I know cold.",
				sub: "Comfortable across the stack — with a bias for clean, maintainable code."
			}), /* @__PURE__ */ jsx("div", {
				className: "mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3",
				children: [
					{
						name: "Frontend",
						icon: Code2
					},
					{
						name: "Backend",
						icon: Server
					},
					{
						name: "Database",
						icon: Database
					},
					{
						name: "Tools",
						icon: Sparkles
					},
					{
						name: "CS",
						icon: GraduationCap
					}
				].map((c, ci) => {
					const rows = skills.filter((s) => s.cat === c.name);
					if (!rows.length) return null;
					const Icon = c.icon;
					return /* @__PURE__ */ jsx(motion.div, {
						initial: {
							opacity: 0,
							y: 24
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: {
							once: true,
							margin: "-80px"
						},
						transition: {
							duration: .6,
							delay: ci * .08
						},
						children: /* @__PURE__ */ jsxs(GlassCard, {
							className: "group h-full p-6 transition hover:-translate-y-1 hover:border-[var(--neon)]/40",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "mb-5 flex items-center gap-3",
								children: [/* @__PURE__ */ jsx("div", {
									className: "grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[var(--neon)]/20 to-[var(--neon-2)]/20 ring-1 ring-inset ring-white/10",
									children: /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5 text-[var(--neon)]" })
								}), /* @__PURE__ */ jsx("h3", {
									className: "font-display text-lg font-semibold",
									children: c.name
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "space-y-4",
								children: rows.map((s, i) => /* @__PURE__ */ jsx(SkillBar, {
									name: s.name,
									level: s.level,
									delay: i * .08
								}, s.name))
							})]
						})
					}, c.name);
				})
			})]
		})
	});
}
function Projects() {
	return /* @__PURE__ */ jsx("section", {
		id: "projects",
		className: "relative py-24 sm:py-32",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ jsx(SectionTitle, {
				eyebrow: "Selected work",
				title: "Projects with intent.",
				sub: "Small, focused builds — each solving a real problem end-to-end."
			}), /* @__PURE__ */ jsx("div", {
				className: "mt-14 grid grid-cols-1 gap-6 md:grid-cols-2",
				children: projects.map((p, i) => /* @__PURE__ */ jsxs(motion.a, {
					href: "#",
					initial: {
						opacity: 0,
						y: 24
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-80px"
					},
					transition: {
						duration: .6,
						delay: i * .08
					},
					className: "group relative overflow-hidden rounded-3xl",
					children: [/* @__PURE__ */ jsx("div", { className: `absolute inset-0 bg-gradient-to-br ${p.color} opacity-40 blur-2xl transition group-hover:opacity-70` }), /* @__PURE__ */ jsxs(GlassCard, {
						className: "relative flex h-full flex-col justify-between p-8 transition group-hover:-translate-y-1 group-hover:border-[var(--neon)]/40",
						children: [/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsxs("div", {
								className: "mb-4 flex items-center justify-between",
								children: [/* @__PURE__ */ jsxs("span", {
									className: "text-xs uppercase tracking-[0.2em] text-muted-foreground",
									children: ["Project ", String(i + 1).padStart(2, "0")]
								}), /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-5 w-5 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--neon)]" })]
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "font-display text-2xl font-semibold sm:text-3xl",
								children: p.title
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-3 text-muted-foreground",
								children: p.desc
							})
						] }), /* @__PURE__ */ jsx("div", {
							className: "mt-6 flex flex-wrap gap-2",
							children: p.tags.map((t) => /* @__PURE__ */ jsx("span", {
								className: "rounded-full border border-border/60 bg-white/5 px-3 py-1 text-xs text-muted-foreground",
								children: t
							}, t))
						})]
					})]
				}, p.title))
			})]
		})
	});
}
function Timeline() {
	return /* @__PURE__ */ jsx("section", {
		id: "journey",
		className: "relative py-24 sm:py-32",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-4xl px-6",
			children: [/* @__PURE__ */ jsx(SectionTitle, {
				eyebrow: "Experience & education",
				title: "The road so far."
			}), /* @__PURE__ */ jsxs("div", {
				className: "relative mt-14",
				children: [/* @__PURE__ */ jsx("div", { className: "absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--neon)] via-[var(--neon-2)] to-transparent md:left-1/2" }), /* @__PURE__ */ jsx("div", {
					className: "space-y-10",
					children: timeline.map((t, i) => /* @__PURE__ */ jsxs(motion.div, {
						initial: {
							opacity: 0,
							y: 20
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: {
							once: true,
							margin: "-80px"
						},
						transition: {
							duration: .6,
							delay: i * .05
						},
						className: `relative pl-12 md:grid md:grid-cols-2 md:gap-10 md:pl-0 ${i % 2 ? "md:[&>*:first-child]:col-start-2" : ""}`,
						children: [/* @__PURE__ */ jsx("div", { className: "absolute left-4 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--neon)] shadow-[0_0_16px_var(--neon)] md:left-1/2" }), /* @__PURE__ */ jsx("div", {
							className: i % 2 ? "md:pl-10" : "md:pr-10 md:text-right",
							children: /* @__PURE__ */ jsxs(GlassCard, {
								className: "p-6",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--neon)]",
										children: [/* @__PURE__ */ jsx("span", {
											className: "rounded-full border border-[var(--neon)]/30 bg-[var(--neon)]/10 px-2 py-0.5",
											children: t.kind
										}), /* @__PURE__ */ jsx("span", {
											className: "text-muted-foreground",
											children: t.when
										})]
									}),
									/* @__PURE__ */ jsx("h3", {
										className: "mt-3 font-display text-xl font-semibold",
										children: t.title
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-sm text-muted-foreground",
										children: t.place
									}),
									/* @__PURE__ */ jsx("p", {
										className: "mt-3 text-sm text-muted-foreground",
										children: t.desc
									})
								]
							})
						})]
					}, t.title))
				})]
			})]
		})
	});
}
function Certifications() {
	return /* @__PURE__ */ jsx("section", {
		id: "certifications",
		className: "relative py-24 sm:py-32",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ jsx(SectionTitle, {
				eyebrow: "Certifications",
				title: "Always learning."
			}), /* @__PURE__ */ jsx("div", {
				className: "mt-14 grid grid-cols-1 gap-6 md:grid-cols-3",
				children: certifications.map((c, i) => /* @__PURE__ */ jsx(motion.div, {
					initial: {
						opacity: 0,
						y: 24
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-80px"
					},
					transition: {
						duration: .6,
						delay: i * .08
					},
					children: /* @__PURE__ */ jsxs(GlassCard, {
						className: "group h-full p-6 transition hover:-translate-y-1 hover:border-[var(--neon)]/40",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[var(--neon)]/20 to-[var(--neon-2)]/20 ring-1 ring-inset ring-white/10",
								children: /* @__PURE__ */ jsx(Award, { className: "h-5 w-5 text-[var(--neon)]" })
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "font-display text-lg font-semibold",
								children: c.name
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: c.org
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground",
								children: c.year
							})
						]
					})
				}, c.name))
			})]
		})
	});
}
function Articles() {
	return /* @__PURE__ */ jsx("section", {
		id: "articles",
		className: "relative py-24 sm:py-32",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ jsx(SectionTitle, {
				eyebrow: "Writing",
				title: "Featured articles.",
				sub: "Notes on design, engineering and the space between."
			}), /* @__PURE__ */ jsx("div", {
				className: "mt-14 grid grid-cols-1 gap-6 md:grid-cols-3",
				children: articles.map((a, i) => /* @__PURE__ */ jsx(motion.a, {
					href: "#",
					initial: {
						opacity: 0,
						y: 24
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-80px"
					},
					transition: {
						duration: .6,
						delay: i * .08
					},
					className: "group",
					children: /* @__PURE__ */ jsxs(GlassCard, {
						className: "flex h-full flex-col p-6 transition group-hover:-translate-y-1 group-hover:border-[var(--neon)]/40",
						children: [
							/* @__PURE__ */ jsx(BookOpen, { className: "h-6 w-6 text-[var(--neon)]" }),
							/* @__PURE__ */ jsx("h3", {
								className: "mt-4 font-display text-lg font-semibold leading-snug",
								children: a.title
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-2 flex-1 text-sm text-muted-foreground",
								children: a.excerpt
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-5 flex items-center justify-between text-xs text-muted-foreground",
								children: [/* @__PURE__ */ jsx("span", { children: a.read }), /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" })]
							})
						]
					})
				}, a.title))
			})]
		})
	});
}
function CodingProfiles() {
	return /* @__PURE__ */ jsx("section", {
		id: "profiles",
		className: "relative py-24 sm:py-32",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ jsx(SectionTitle, {
				eyebrow: "Coding profiles",
				title: "Where I sharpen my saw."
			}), /* @__PURE__ */ jsx("div", {
				className: "mt-14 grid grid-cols-2 gap-4 md:grid-cols-4",
				children: codingProfiles.map((cp, i) => /* @__PURE__ */ jsx(motion.a, {
					href: cp.url,
					target: "_blank",
					rel: "noreferrer",
					initial: {
						opacity: 0,
						y: 24
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: {
						once: true,
						margin: "-80px"
					},
					transition: {
						duration: .6,
						delay: i * .06
					},
					className: "group",
					children: /* @__PURE__ */ jsxs(GlassCard, {
						className: "p-5 transition group-hover:-translate-y-1 group-hover:border-[var(--neon)]/40",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ jsx("span", {
									className: "font-display text-sm font-semibold",
									children: cp.name
								}), /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4 text-muted-foreground transition group-hover:text-[var(--neon)]" })]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-3 text-xs text-muted-foreground",
								children: cp.handle
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-4 text-lg text-gradient font-display font-semibold",
								children: cp.stat
							})
						]
					})
				}, cp.name))
			})]
		})
	});
}
function Contact() {
	const formRef = useRef(null);
	const [state, setState] = useState("idle");
	async function onSubmit(e) {
		e.preventDefault();
		if (!formRef.current) return;
		setState("sending");
		try {
			await new Promise((r) => setTimeout(r, 900));
			setState("ok");
			formRef.current.reset();
		} catch {
			setState("err");
		}
	}
	return /* @__PURE__ */ jsx("section", {
		id: "contact",
		className: "relative py-24 sm:py-32",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-4xl px-6",
			children: [/* @__PURE__ */ jsx(SectionTitle, {
				eyebrow: "Contact",
				title: "Let's build something.",
				sub: "Have a project, role or idea in mind? Drop me a note — I usually reply within a day."
			}), /* @__PURE__ */ jsx(motion.div, {
				initial: {
					opacity: 0,
					y: 24
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: {
					once: true,
					margin: "-80px"
				},
				transition: { duration: .7 },
				className: "mt-12",
				children: /* @__PURE__ */ jsx(GlassCard, {
					className: "p-6 sm:p-10",
					children: /* @__PURE__ */ jsxs("form", {
						ref: formRef,
						onSubmit,
						className: "grid grid-cols-1 gap-5 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ jsxs("label", {
								className: "block sm:col-span-1",
								children: [/* @__PURE__ */ jsx("span", {
									className: "text-xs uppercase tracking-[0.2em] text-muted-foreground",
									children: "Name"
								}), /* @__PURE__ */ jsx("input", {
									required: true,
									name: "user_name",
									className: "mt-2 w-full rounded-xl border border-border/60 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-[var(--neon)]/60 focus:bg-white/10",
									placeholder: "Your name"
								})]
							}),
							/* @__PURE__ */ jsxs("label", {
								className: "block sm:col-span-1",
								children: [/* @__PURE__ */ jsx("span", {
									className: "text-xs uppercase tracking-[0.2em] text-muted-foreground",
									children: "Email"
								}), /* @__PURE__ */ jsx("input", {
									required: true,
									type: "email",
									name: "user_email",
									className: "mt-2 w-full rounded-xl border border-border/60 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-[var(--neon)]/60 focus:bg-white/10",
									placeholder: "you@domain.com"
								})]
							}),
							/* @__PURE__ */ jsxs("label", {
								className: "block sm:col-span-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: "text-xs uppercase tracking-[0.2em] text-muted-foreground",
									children: "Message"
								}), /* @__PURE__ */ jsx("textarea", {
									required: true,
									name: "message",
									rows: 5,
									className: "mt-2 w-full resize-none rounded-xl border border-border/60 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-[var(--neon)]/60 focus:bg-white/10",
									placeholder: "Tell me about the project…"
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "sm:col-span-2 flex items-center justify-between gap-4",
								children: [/* @__PURE__ */ jsxs("p", {
									className: "text-xs text-muted-foreground",
									children: ["Or email me directly at ", /* @__PURE__ */ jsx("a", {
										href: `mailto:${profile.email}`,
										className: "text-foreground underline",
										children: profile.email
									})]
								}), /* @__PURE__ */ jsxs("button", {
									disabled: state === "sending",
									type: "submit",
									className: "inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--neon)] to-[var(--neon-2)] px-6 py-3 text-sm font-medium text-black glow-ring transition hover:brightness-110 disabled:opacity-60",
									children: [state === "sending" ? "Sending…" : state === "ok" ? "Sent ✓" : "Send message", /* @__PURE__ */ jsx(Send, { className: "h-4 w-4" })]
								})]
							}),
							state === "err" && /* @__PURE__ */ jsx("p", {
								className: "sm:col-span-2 text-sm text-destructive",
								children: "Something went wrong — please try email instead."
							})
						]
					})
				})
			})]
		})
	});
}
function Footer() {
	const socials = [
		{
			icon: Github,
			href: profile.github,
			label: "GitHub"
		},
		{
			icon: Linkedin,
			href: profile.linkedin,
			label: "LinkedIn"
		},
		{
			icon: Instagram,
			href: profile.instagram,
			label: "Instagram"
		},
		{
			icon: Facebook,
			href: profile.facebook,
			label: "Facebook"
		}
	];
	return /* @__PURE__ */ jsx("footer", {
		className: "relative border-t border-border/60 py-12",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "text-center md:text-left",
				children: [/* @__PURE__ */ jsx("div", {
					className: "font-display text-lg font-semibold",
					children: "Abinesh K"
				}), /* @__PURE__ */ jsxs("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" — Designed & built with care."
					]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "flex items-center gap-2",
				children: socials.map((s) => {
					const Icon = s.icon;
					return /* @__PURE__ */ jsx("a", {
						href: s.href,
						target: "_blank",
						rel: "noreferrer",
						"aria-label": s.label,
						className: "grid h-10 w-10 place-items-center rounded-full border border-border/60 bg-white/5 transition hover:-translate-y-0.5 hover:border-[var(--neon)]/50 hover:text-[var(--neon)]",
						children: /* @__PURE__ */ jsx(Icon, { className: "h-4 w-4" })
					}, s.label);
				})
			})]
		})
	});
}
function Portfolio() {
	const [theme, setTheme] = useState("dark");
	useEffect(() => {
		const root = document.documentElement;
		root.classList.remove("dark", "light");
		root.classList.add(theme);
	}, [theme]);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(LoadingScreen, {}),
		/* @__PURE__ */ jsx(CustomCursor, {}),
		/* @__PURE__ */ jsxs("div", {
			className: "relative min-h-screen",
			children: [
				/* @__PURE__ */ jsx(Nav, {
					theme,
					toggleTheme: () => setTheme((t) => t === "dark" ? "light" : "dark")
				}),
				/* @__PURE__ */ jsxs("main", { children: [
					/* @__PURE__ */ jsx(Hero, {}),
					/* @__PURE__ */ jsx(About, {}),
					/* @__PURE__ */ jsx(Skills, {}),
					/* @__PURE__ */ jsx(Projects, {}),
					/* @__PURE__ */ jsx(Timeline, {}),
					/* @__PURE__ */ jsx(Certifications, {}),
					/* @__PURE__ */ jsx(Articles, {}),
					/* @__PURE__ */ jsx(CodingProfiles, {}),
					/* @__PURE__ */ jsx(Contact, {})
				] }),
				/* @__PURE__ */ jsx(Footer, {})
			]
		})
	] });
}
//#endregion
export { Portfolio as component };
