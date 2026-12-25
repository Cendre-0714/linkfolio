// 只需修改下面 CONFIG 里的内容，就能换成你自己的主页
const CONFIG = {
  name: "Cendre",
  avatarText: "C", // 头像里显示的一个字或字母
  bio: "光遇工具开发 / 数据工程 / 全栈 & AI。不做占位的空壳，做真的能打开的功能。",
  socials: [
    { label: "GitHub · Cendre-0714", url: "https://github.com/Cendre-0714" },
    { label: "GitHub · HLY-0601", url: "https://github.com/HLY-0601" },
    { label: "Voidborn", url: "https://hly-0601.github.io/voidborn/" }
  ],
  projects: [
    {
      title: "Voidborn",
      desc: "光遇工具站：图鉴、每日任务、落石、身高、规划器、云同步，持续更新中。",
      url: "https://hly-0601.github.io/voidborn/",
      tags: ["Sky: Children of the Light", "工具站"]
    },
    {
      title: "mcpscope",
      desc: "Go 零依赖 MCP 监控 CLI：扫描、体检、代理门卫、基线漂移检测。",
      url: "https://github.com/HLY-0601/mcpscope",
      tags: ["Go", "MCP", "CLI"]
    },
    {
      title: "dsh-plugin-sentry",
      desc: "deepseek-harness 插件安全审计工具，17 条规则、A–F 评级、零依赖。",
      url: "https://github.com/Cendre-0714/dsh-plugin-sentry",
      tags: ["安全审计", "插件"]
    },
    {
      title: "Mnemo-Sonnet",
      desc: "记忆驱动的自我进化模型：四层记忆架构与实测。",
      url: "https://github.com/HLY-0601/mnemo-sonnet-agent",
      tags: ["AI", "记忆"]
    },
    {
      title: "repack",
      desc: "JavaScript 部分求值优化器：打包时把能算的先算完，宁可少优化，不可算错。",
      url: "https://github.com/Cendre-0714/repack",
      tags: ["JavaScript", "编译器"]
    },
    {
      title: "Cendre 门户",
      desc: "液态玻璃个人门户，20 组渐变可切换，聚合全部项目入口。",
      url: "https://cendre-0714.github.io/myweb-liquid-glass/",
      tags: ["液态玻璃", "门户"]
    }
  ],
  links: [
    { label: "Voidborn 运营后台", note: "模块与更新日志", url: "https://cendre-0714.github.io/voidborn-admin/" },
    { label: "天空雷达 sky-radar", note: "光遇客户端数据表速览", url: "https://github.com/Cendre-0714/sky-radar" }
  ]
};

const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("linkfolio-theme", theme);
}

const savedTheme = localStorage.getItem("linkfolio-theme");
applyTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

document.getElementById("name").textContent = CONFIG.name;
document.getElementById("avatar").textContent = CONFIG.avatarText;
document.getElementById("bio").textContent = CONFIG.bio;
document.title = `${CONFIG.name} · 个人主页`;

const socialsEl = document.getElementById("socials");
CONFIG.socials.forEach((item) => {
  const a = document.createElement("a");
  a.href = item.url;
  a.textContent = item.label;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  socialsEl.appendChild(a);
});

const projectsEl = document.getElementById("projects");
CONFIG.projects.forEach((p) => {
  const a = document.createElement("a");
  a.className = "card";
  a.href = p.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";

  const h3 = document.createElement("h3");
  h3.textContent = p.title;
  const desc = document.createElement("p");
  desc.textContent = p.desc;

  a.append(h3, desc);
  (p.tags || []).forEach((tag) => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = tag;
    a.appendChild(span);
  });
  projectsEl.appendChild(a);
});

const linksEl = document.getElementById("links");
CONFIG.links.forEach((item) => {
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.href = item.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";

  const label = document.createElement("span");
  label.textContent = item.label;
  const note = document.createElement("small");
  note.textContent = item.note || "";

  a.append(label, note);
  li.appendChild(a);
  linksEl.appendChild(li);
});
