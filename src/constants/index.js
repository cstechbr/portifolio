import {
  AiOutlineHeart,
  AiOutlineInstagram,
  AiOutlineWhatsApp,
  AiOutlineMail,
} from "react-icons/ai";
import {
  SlSocialLinkedin,
  SlSocialGithub,
} from "react-icons/sl";

const heart = <AiOutlineHeart />,
  instagram = <AiOutlineInstagram />,
  linkedin = <SlSocialLinkedin />,
  github = <SlSocialGithub />,
  whatsapp = <AiOutlineWhatsApp />,
  email = <AiOutlineMail />;

export const navLinks = [
  { name: "Sobre", url: "#about" },
  { name: "Projetos", url: "#project" },
  { name: "Contato", url: "#contact" },
];

export const about = {
  name: "Caique Sousa",
  age: "30 anos",
  country: "São Paulo/Brasil",
  profission: "Desenvolvedor",
  about: `Sou desenvolvedor web com mais de 10 anos de experiência, sempre guiado pela paixão por criar soluções inovadoras e impactantes.\nTenho um forte compromisso com o aprendizado contínuo e procuro me envolver em projetos desafiadores que me permitam explorar novas tecnologias e aperfeiçoar minhas habilidades.\nAcredito que cada projeto é uma oportunidade única de crescimento, e me realizo ao ver o impacto positivo do meu trabalho.\nMeu objetivo é contribuir ativamente para o sucesso dos projetos em que participo, trazendo dedicação, proatividade e um olhar atento aos detalhes.\nBusco sempre entregar resultados que me tragam orgulho e que inspirem o time ao meu redor, fortalecendo minha trajetória como desenvolvedor e deixando minha marca em cada linha de código.`

};

export const project = [
  {
    title: "Utilizi BR",
    url: "https://utilizibr.com.br/",
    description: "Aqui você encontra várias ferramentas úteis para o seu dia a dia.",
	skills : "React Js • Next Js • Tailwind • Javascript • PWA • Frame Motion",
  },
  {
    title: "Game Counter BR",
    url: "https://gamecounterbr.vercel.app/",
    description: "Um aplicativo pwa para ajudar no controle de partidas de jogos como Magic, Pokemon TCG, Xadrez, e muitos outros.",
	skills : "React Js • Next Js • Tailwind • Javascript • PWA • Frame Motion • Three Js",
  },
  {
    title: "B3",
    url: "https://www.acervob3.com.br/",
    description: "Site de consulta de documentos da B3",
	skills : "React Js • Next Js • Sass • Javascript",
  },
  {
    title: "Safita Store",
    url: "https://www.safitavestuario.com.br/",
    description: "Ecommerce da marca Safita de moda streetwear",
	skills : "Html • Javascript • Css • Loja Integrada",
  },
  {
    title: "Rajadu Store",
    url: "https://www.rajadu.com.br/",
    description: "Ecommerce de acessórios e moda streetwear",
	skills : "Html • Javascript • Css • Loja Integrada",
  },
  {
    title: "Funnelever Landing page",
    url: "https://landing-page-nextjs-five.vercel.app/home",
    description: "Landing page de apresentação da empresa",
	skills : "React Js • Next Js • Sass • Javascript",
  },
  {
    title: "Plus Up Landing page",
    url: "https://plus-up.vercel.app/",
    description: "Landing page de apresentação da empresa",
	skills : "React Js • Next Js • Sass • Javascript",
  },
  {
    title: "CS Tech Bank",
    url: "https://template-bank-iota.vercel.app/",
    description: "template de banco com transição animada e objetos 3D",
    skills: "React Js • Next Js • Sass • Javascript • Frame Motion • Three Js",
  },
  {
    title: "Login Page",
    url: "https://login-nextjs-steel.vercel.app/login",
    description: "Pagina de login com transição animada",
	skills : "React Js • Next Js • Sass • Javascript",
  },
  // {
  //   title: "Clone Dropbox",
  //   skills1: "REACT JS",
  //   skills2: "NEXT JS",
  //   skills3: "JS",
  //   url: "https://dropbox-clone-cs.netlify.app/",
  //   description: "Clone layout Dropbox",
	// skills : "React Js • Next Js • Sass • Js",
  // },
  // {
  //   title: "Simples & Natural",
  //   url: "http://www.simplesenatural.com.br/",
  //   description: "Site de loja de produtos naturais",
	// skills : "Html • Js • Sass • Webpack",
  // },
  // {
  //   title: "Portifolio de Moda",
  //   url: "https://caiqueira-portifolio.netlify.app/",
  //   description: "Portifolio de Modelo (Em Construção)",
	// skills : "Html • Js • Css • Webpack",
  // },
  // {
  //   title: "Gerador de QR Code",
  //   url: "https://qr-code-cs-tech.netlify.app/",
  //   description: "Site Gerador de QR Code",
	// skills : "Vue Js • Css • Js",
  // },
  // {
  //   title: "Jantar Unilever Hellmanns",
  //   url: "https://jantar-unilever-hellmanns.netlify.app/unilever",
  //   description: "Jantar Unilever Hellmanns 2020 Digital, evento gastronômico",
	// skills : "Html • Js • Sass • Webpack",
  // },
  // {
  //   title: "Brasa na Mesa",
  //   url: "https://brasa-na-mesa-digital-2021.netlify.app/",
  //   description: "Brasa na Mesa Digital 2021, evento gastronômico",
	// skills : "Html • Js • Sass • Webpack",
  // },
  // {
  //   title: "Cozinha de Migrantes",
  //   url: "https://cozinha-de-imigrantes-cs.netlify.app/",
  //   description: "Site do livro Cozinha de Imigrantes",
	// skills : "Html • Js • Sass • Webpack",
  // },
  // {
  //   title: "Clone Pinterest",
  //   url: "https://clone-pinterest-cs-tech.netlify.app/",
  //   description: "Clone layout Pinterest",
	// skills : "Html • Js • Css • Webpack",
  // },
  // {
  //   title: "Mesa Rio",
  //   url: "https://mesa-rio-2020-cs.netlify.app/",
  //   description: "Mesa Rio Digital 2020, evento gastronômico",
	// skills : "Html • Js • Sass • Webpack",
  // },
  // {
  //   title: "Mesa Regeneração",
  //   url: "https://mesa-regeneracao-2020.netlify.app/",
  //   description: "Mesa Regeneração 2020, evento gastronômico",
	// skills : "Html • Js • Sass • Webpack",
  // },
  // {
  //   title: "Fazenda Mangalo",
  //   url: "https://www.fazendamangalo.com.br/",
  //   description: "Site da Fazenda Mangalo",
	// skills : "Html • Google Site • Sass",
  // },
];

export const footer = {
  copy: `© Copyright ${new Date().getFullYear()}  CS Tech - Todos os direitos reservados - Desenvolvido por: CS Tech`,
  social: [
    {
      name: "Linkedin",
      component: linkedin,
      url: "https://www.linkedin.com/in/caique-sousa-444776148/",
    },
    {
      name: "Github",
      component: github,
      url: "https://github.com/andersoncsousa",
    },
    {
      name: "Whatsapp",
      component: whatsapp,
      url: "https://wa.me/5511989770287",
    },
    // {
    //   name: "Instagram",
    //   component: instagram,
    //   url: "https://www.instagram.com/caiqueira/",
    // },
    // {
    //   name: "Email",
    //   component: email,
    //   url: "mailto:caique_sousa@outlook.com.br",
    // },
  ],
};
