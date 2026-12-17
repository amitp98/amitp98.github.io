(this.webpackJsonpportfolio=this.webpackJsonpportfolio||[]).push([[0],{29:function(e,t,n){},33:function(e,t,n){},34:function(e,t,n){},36:function(e,t,n){},37:function(e,t,n){},38:function(e,t,n){},39:function(e,t,n){},40:function(e,t,n){},41:function(e,t,n){},42:function(e,t,n){},44:function(e,t,n){},46:function(e,t,n){"use strict";n.r(t);var a=n(9),i=n(3),c=n(1),s=n(0),r=Object(c.createContext)(),l=function ThemeProvider({children}){
  const query = "(prefers-color-scheme: dark)";
  const [savedTheme, setSavedTheme] = c.useState(() => {
    try {
      const value = window.localStorage.getItem('portfolio-theme')
      return value === 'light' || value === 'dark' ? value : null
    } catch {
      return null
    }
  })
  const [systemTheme, setSystemTheme] = c.useState(() =>
    window.matchMedia(query).matches ? 'dark' : 'light'
  )
  const themeName = savedTheme ?? systemTheme

  c.useEffect(() => {
    const preference = window.matchMedia(query)
    const updateTheme = ({ matches }) => setSystemTheme(matches ? 'dark' : 'light')

    preference.addEventListener('change', updateTheme)
    updateTheme(preference)
    return () => preference.removeEventListener('change', updateTheme)
  }, [])

  const toggleTheme = () => {
    const nextTheme = themeName === 'dark' ? 'light' : 'dark'
    setSavedTheme(nextTheme)
    try {
      window.localStorage.setItem('portfolio-theme', nextTheme)
    } catch {
      // The theme remains active for this page when storage is unavailable.
    }
  }
  return s.jsx(r.Provider, {value: [{themeName, toggleTheme}], children});
},o="https://amitp98.github.io/",j="amitp98.github.io",d={name:"Amit",description:"Senior Software Developer with strong problem-solving skills and the ability to adapt quickly to new technologies.",social:{github:"https://github.com/amitp98"}},m=[{name:"Digitalization of CPI (Ministry of Statistics, GoI)",description:"Digitalization of Consumer Price Index (CPI) data collection and administration for rural and urban sectors through cross-platform mobile applications.",stack:["Ionic framework","TypeScript"]},{name:"ML-based user authentication",description:"Multimodal Biometrics for user authentication using mouse dynamics, keystroke and face modalities through feature classification of modalities.",stack:["Python","Machine Learning"]},{name:"Voting system using Blockchain",description:"Voting portal based on Blockchain network created using Hyperledger Fabric.",stack:["Hyperledger Fabric","TypeScript"],sourceCode:"https://github.com/amitp98/E-Voting-portal-using-Hyperledger-Fabric-Blockchain"},{name:"Sentiment analysis",description:"Sentiment analysis on IMDb movie reviews to classify them as positive or negative. Applied standard NLP steps and language understanding algorithms to predict user sentiments.",stack:["Python","NLP/ML"]},{name:"PC-Control Android app",description:"Android app to control a few actions on PC. Implemented using Socket Programming in Java.",stack:["Android","Java"],sourceCode:"https://github.com/amitp98/PC-Control-Android-App"},{name:"Ionic To-do list App",description:"To-do List cross-platform app developed with Ionic framework. SQLite is used for local storage in the app.",stack:["Ionic framework","TypeScript"],sourceCode:"https://github.com/amitp98/Ionic-To-do-List-App"}],b=[{"name":"Programming Languages","items":[["Python","Py","python"],["JavaScript","JS","javascript"],["TypeScript","TS","typescript"],["C/C++","C++","cplusplus"]]},{"name":"Frameworks and Libraries","items":[["React","⚛","react"],["Node.js","JS","nodejs"],["Rasa NLU","💬","rasa"],["Pandas","▤","pandas"],["NumPy","∑","numpy"],["Flask","⚗","flask"],["Express.js","EX","express"],["Flutter","FL","flutter"],["Ionic","◉","ionic"]]},{"name":"Others","items":[["HTML","</>","html5"],["CSS","#","css3"],["AI/ML","✦"],["NLP/Chatbot","💬"],["SQL","▤"],["SQLite","▤","sqlite"],["MongoDB","◈","mongodb"],["InfluxDB","▤","influxdb"],["Elasticsearch","⌕","elasticsearch"],["Kibana","▥","kibana"],["Grafana","◒","grafana"],["Power Platform","▦"],["Android","▣","android"],["REST APIs","⇄"],["Claude Code","✳","claude"],["Copilot","✧","githubcopilot"],["Git","⑂","git"],["Linux","🐧","linux"],["DSA","⋮"]]}],h={},u=n(17),p=n.n(u),f=n(15),O=n.n(f),x=n(19),_=n.n(x),g=n(18),k=n.n(g),v=(n(29),function(){var e=Object(c.useContext)(r),t=Object(i.a)(e,1)[0],n=t.themeName,a=t.toggleTheme,l=Object(c.useState)(!1),o=Object(i.a)(l,2),j=o[0],d=o[1],u=function(){return d(!j)};return Object(s.jsxs)("nav",{className:"center nav",children:[Object(s.jsxs)("ul",{style:{display:j?"flex":null},className:"nav__list",children:[b.length?Object(s.jsx)("li",{className:"nav__list-item",children:Object(s.jsx)("a",{href:"#skills",onClick:u,className:"link link--nav",children:"Skills"})}):null,m.length?Object(s.jsx)("li",{className:"nav__list-item",children:Object(s.jsx)("a",{href:"#projects",onClick:u,className:"link link--nav",children:"Projects"})}):null,h.email?Object(s.jsx)("li",{className:"nav__list-item",children:Object(s.jsx)("a",{href:"#contact",onClick:u,className:"link link--nav",children:"Contact"})}):null]}),s.jsxs("button",{type:"button",onClick:a,className:"btn btn--icon nav__theme","aria-label":n==="dark"?"Switch to light theme":"Switch to dark theme",children:[n==="dark"?s.jsx(O.a,{}):s.jsx(p.a,{}),s.jsx("span",{children:"Theme"})]}),Object(s.jsx)("button",{type:"button",onClick:u,className:"btn btn--icon nav__hamburger","aria-label":"toggle navigation",children:j?Object(s.jsx)(k.a,{}):Object(s.jsx)(_.a,{})})]})}),N=(n(33),function(){var e=o,t=j;return Object(s.jsxs)("header",{className:"header center",children:[Object(s.jsx)("h3",{children:e?Object(s.jsx)("a",{href:e,className:"link",children:t}):t}),Object(s.jsx)(v,{})]})}),y=n(20),w=n.n(y),C=n(21),S=n.n(C),I=(n(34),function(){
function typedText(text, delay, interval) {
  return Object(s.jsxs)(s.Fragment, {children: [
    Object(s.jsx)("span", {className: "about__spoken", children: text}),
    Object(s.jsx)("span", {"aria-hidden": true, children: Array.from(text, (character, index) =>
      Object(s.jsx)("span", {
        className: "about__character",
        style: {animationDelay: (delay + index * interval) + "ms"},
        children: character
      }, index)
    )})
  ]});
}
var e=d.name,t=d.role,n=d.description,a=d.resume,i=d.social;
const nameDelay = 770;
const nameInterval = 30;
const revealDelay = e ? nameDelay + Array.from(e).length * nameInterval + 60 : 500;
return Object(s.jsxs)("div",{className:"about center",style:{"--intro-reveal-delay":revealDelay+"ms"},children:[
  Object(s.jsxs)("div", {className: "about__prompt", "aria-hidden": true, children: [
    Object(s.jsx)("span", {children: "$"}),
    Object(s.jsx)("span", {className: "about__command", children: typedText("whoami", 100, 65)})
  ]}),e&&Object(s.jsxs)("h1",{className:"about__greeting",children:[typedText("Hi, I am ",500,30),Object(s.jsx)("span",{className:"about__name",children:typedText(e+".",nameDelay,nameInterval)})]}),t&&Object(s.jsxs)("h2",{className:"about__role animate__animated animate__fadeInUp",children:["A ",t,"."]}),Object(s.jsx)("h3",{className:"about__role animate__animated animate__fadeInUp animate__delay-600ms",children:"Welcome to my website!"}),Object(s.jsx)("p",{className:"about__desc animate__animated animate__fadeIn animate__delay-1s",children:n&&n}),Object(s.jsx)("div",{className:"about__contact center  animate__animated animate__fadeIn animate__delay-1s",children:i&&Object(s.jsxs)(s.Fragment,{children:[i.github&&Object(s.jsxs)("a",{href:i.github,target:"_blank",rel:"noopener noreferrer",className:"btn-rounded-white about__github",children:[Object(s.jsx)(T.a,{fontSize:"small"}),"GitHub"]}),i.linkedin&&Object(s.jsx)("a",{href:i.linkedin,"aria-label":"linkedin",className:"link link--icon",children:Object(s.jsx)(w.a,{})})]})}),Object(s.jsx)("div",{className:"about__contact center animate__animated animate__fadeIn animate__delay-1s",children:a&&Object(s.jsx)("a",{href:a,children:Object(s.jsx)("span",{type:"button",className:"btn-rounded-white",children:"Resume"})})}),Object(s.jsx)("div",{className:"arrow center animate__animated animate__fadeIn animate__delay-1s",children:Object(s.jsx)("a",{href:"#skills","aria-label":"View skills",children:Object(s.jsx)(S.a,{fontSize:"large"})})})]})}),P=n(7),L=n.n(P),E=n(14),T=n.n(E),A=n(22),M=n.n(A),F=(n(36),function(e){var t=e.project;return Object(s.jsxs)("div",{className:"project",children:[Object(s.jsx)("h3",{children:t.name}),Object(s.jsx)("p",{className:"project__description",children:t.description}),t.stack&&Object(s.jsx)("ul",{className:"project__stack",children:t.stack.map((function(e){return Object(s.jsx)("li",{className:"project__stack-item",children:e},L()())}))}),Object(s.jsxs)("div",{className:"project__actions",children:[t.sourceCode&&Object(s.jsx)("a",{href:t.sourceCode,target:"_blank",rel:"noopener noreferrer","aria-label":"source code",className:"link link--icon",children:Object(s.jsx)(T.a,{})}),t.livePreview&&Object(s.jsx)("a",{href:t.livePreview,"aria-label":"live preview",className:"link link--icon",children:Object(s.jsx)(M.a,{})})]})]})}),H=(n(37),function Projects(){
  const sectionRef = c.useRef(null);
  c.useEffect(() => {
    const section = sectionRef.current
    const rows = section?.querySelectorAll('.projects__row')
    if (!rows || rows.length < 2) return

    const lastRow = rows[rows.length - 1]
    let frame = 0
    const update = () => {
      frame = 0
      const sectionTop = section.getBoundingClientRect().top
      const lastRowTop = lastRow.getBoundingClientRect().top
      const firstRowHeight = rows[0].offsetHeight
      const progress = Math.max(0, Math.min(1, 1 - (lastRowTop - Math.max(0, sectionTop)) / firstRowHeight))
      section.style.setProperty('--project-stack-scale', String(1 - progress * 0.08))
    }
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  if (!m.length) return null;
  const rows = [];
  for (let index = 0; index < m.length; index += 3) {
    rows.push(m.slice(index, index + 3));
  }
  return s.jsxs("section", {
    id: "projects",
    ref: sectionRef,
    className: "section projects",
    children: [
      s.jsx("h2", {className: "section__title", children: "Projects"}),
      rows.map(row => s.jsx("div", {
        className: "projects__row",
        children: s.jsx("div", {
          className: "projects__grid",
          children: row.map(project => s.jsx(F, {project}, project.name))
        })
      }, row[0].name))
    ]
  });
}),D=(n(38),function Skills(){
  if (!b.length) return null;
  return s.jsxs("section", {
    className: "section skills",
    id: "skills",
    children: [
      s.jsx("h2", {className: "section__title", children: "Skills"}),
      b.map(({name, items}) => s.jsxs("div", {
        className: "skills__group",
        children: [
          s.jsx("h3", {children: name}),
          s.jsx("ul", {
            className: "skills__list",
            children: items.map(([label, icon, logo]) => s.jsxs("li", {
              className: "skills__list-item",
              children: [
                logo ? s.jsx("img", {className: "skills__logo", src: "./static/skills/" + logo + ".svg", alt: "", width: "22", height: "22"}) : s.jsx("span", {className: "skills__icon", "aria-hidden": true, children: icon}),
                label
              ]
            }, label))
          })
        ]
      }, name))
    ]
  });
}),J=n(11),B=n.n(J),G=(n(39),function(){var e=Object(c.useState)(!1),t=Object(i.a)(e,2),n=t[0],a=t[1];return Object(c.useEffect)((function(){var e=function(){return window.pageYOffset>500?a(!0):a(!1)};return window.addEventListener("scroll",e),function(){return window.removeEventListener("scroll",e)}}),[]),n?Object(s.jsx)("div",{className:"scroll-top",children:Object(s.jsx)("a",{href:"#top",children:Object(s.jsx)(B.a,{fontSize:"large"})})}):null}),z=(n(40),function(){return h.email?Object(s.jsxs)("section",{className:"section contact center",id:"contact",children:[Object(s.jsx)("h2",{className:"section__title",children:"Contact"}),Object(s.jsx)("a",{href:"mailto:".concat(h.email),children:Object(s.jsx)("span",{type:"button",className:"btn btn--outline",children:"Email me"})})]}):null}),R=(n(41),function(){return Object(s.jsxs)("footer",{className:"footer",children:[Object(s.jsx)("div",{children:Object(s.jsx)("a",{href:"#top",className:"footer_btn",children:Object(s.jsx)(B.a,{fontSize:"large"})})}),Object(s.jsxs)("p",{className:"footer_txt",children:[" GitHub Portfolio developed using ReactJS and hosted on GitHub Pages | ",(new Date).getFullYear()]}),Object(s.jsx)("p",{className:"footer_txt",children:Object(s.jsx)("a",{href:"#top",children:Object(s.jsx)("img",{alt:"",src:"https://hits.seeyoufarm.com/api/count/incr/badge.svg?url=https%3A%2F%2Famitp98.github.io&count_bg=%2379C83D&title_bg=%23555555&icon=&icon_color=%23E7E7E7&title=Views (Today and Total)&edge_flat=false"})})})]})}),clickAnimations=new WeakMap(),animateClick=({ target }) => {
  const control = target.closest?.('a[href], button:enabled')
  if (!control?.animate) return

  clickAnimations.get(control)?.cancel()
  const animation = control.animate(
    [{ scale: '0.9' }, { scale: '1.035', offset: 0.55 }, { scale: '1' }],
    { duration: 250, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
  )
  clickAnimations.set(control, animation)
},V=(n(42),n(43),function(){var e=Object(c.useContext)(r),t=Object(i.a)(e,1)[0].themeName;
  const mainRef = c.useRef(null)

  c.useEffect(() => {
    if (!('IntersectionObserver' in window) || !mainRef.current) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add('section-revealed')
          observer.unobserve(target)
        }
      })
    }, { threshold: 0.12 })

    mainRef.current.querySelectorAll('.section__title, .skills__group').forEach((element) => {
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

return Object(s.jsxs)("div",{id:"top",className:"".concat(t," app"),onClickCapture:animateClick,children:[Object(s.jsx)(N,{}),Object(s.jsxs)("main",{ref:mainRef,children:[Object(s.jsx)(I,{}),Object(s.jsx)(D,{}),Object(s.jsx)(H,{}),Object(s.jsx)(z,{})]}),Object(s.jsx)(G,{}),Object(s.jsx)(R,{})]})});n(44);Object(a.render)(Object(s.jsx)(l,{children:Object(s.jsx)(V,{})}),document.getElementById("root"))}},[[46,1,2]]]);
