const translations = {
pt: {
    home: "Home",
    what: "O que é?",
    help: "Como ajudar?",
    news: "Notícias",
    titleGoal: "Objetivo do Site",
    text1: "O principal objetivo deste site é promover a conscientização ambiental por meio da informação, da educação e do engajamento da comunidade.",
    text2: "Buscamos informar a população sobre questões ambientais atuais e divulgar práticas sustentáveis.",
    text3: "Queremos também servir como um ponto de apoio para professores, estudantes e instituições.",
    text4: "Nosso compromisso é inspirar atitudes mais responsáveis e apoiar iniciativas que fazem a diferença.",
    titleEnvironment: "🌍 O que é o Meio Ambiente?",
    text5:"O meio ambiente é tudo o que existe ao nosso redor. É formado pela natureza, como rios, mares, florestas, animais e plantas, mas também inclui as cidades, as casas e tudo o que os seres humanos construíram. 🌱",
    text6:"É muito importante porque nos oferece tudo o que precisamos para viver: o ar que respiramos, a água que bebemos, os alimentos que comemos e até os lugares onde vivemos e estudamos. Por isso, cuidar do meio ambiente é cuidar da nossa própria vida. 🌍",
    text7:"Quando poluímos, derrubamos as florestas ou desperdiçamos recursos, prejudicamos a natureza e colocamos em risco o futuro do planeta. Por isso devemos preservá-lo, economizar água, separar o lixo e plantar árvores. Cada ação conta! 🍃",
    text8:"Proteger o meio ambiente é responsabilidade de todos. Se cada pessoa fizer a sua parte, teremos um mundo mais saudável, bonito e equilibrado para as próximas gerações. 🌺🌳",
    text9:"Como ajudar?",
    text10:"Cuidar do meio ambiente é muito importante para garantir um futuro melhor para todos nós. Pequenas atitudes no dia a dia podem fazer uma grande diferença!",
    text11:"Podemos começar separando o lixo e reciclando sempre que possível. Evitar o desperdício de água e energia também ajuda bastante. Coisas simples, como desligar a luz ao sair do quarto ou fechar a torneira enquanto escovamos os dentes, já fazem impacto.",
    text12:"Plantar árvores e cuidar das áreas verdes ao nosso redor é outra forma de contribuir. Além disso, devemos reduzir o uso de plástico, reutilizar embalagens e preferir sacolas ecológicas.",
    text13:"Andar a pé, de bicicleta ou usar transporte público também é uma boa escolha, pois diminui a poluição do ar. E o mais importante: devemos conversar com outras pessoas sobre a importância de preservar o planeta e incentivar hábitos sustentáveis.",
    text14:"Se cada um fizer a sua parte, juntos podemos proteger a natureza e construir um mundo melhor! 🌍💚",
    newsTitle: "Notícias:",
    news1: "Queimadas no sul do Amazonas",
    news2: "Acúmulo de lixo nos rios",
    news3: "Secas no nordeste do Brasil",
    footer: "Redimensione a janela do navegador para ver o conteúdo se ajustar."
  },
  en: {
    home: "Home",
    what: "What is it?",
    help: "How to help?",
    news: "News",
    titleGoal: "Website Goal",
    text1: "The main goal of this website is to promote environmental awareness through information, education, and community engagement.",
    text2: "We aim to inform people about current environmental issues and share sustainable practices.",
    text3: "We also want to serve as a support point for teachers, students, and institutions.",
    text4: "Our mission is to inspire more responsible attitudes and support impactful initiatives.",
    titleEnvironment: "🌍 What is the Environment?",
    text5: "The environment is everything around us that makes life on Earth possible.",
    text6: "Taking care of the environment is taking care of our own home.",
    newsTitle: "News:",
    news1: "Fires in southern Amazon",
    news2: "Garbage accumulation in rivers",
    news3: "Droughts in northeastern Brazil",
    footer: "Resize the browser window to see the content adjust."
  },
  es: {
    home: "Inicio",
    what: "¿Qué es?",
    help: "Cómo ayudar",
    news: "Noticias",
    titleGoal: "Objetivo del Sitio",
    text1: "El objetivo principal de este sitio es promover la conciencia ambiental a través de la información, la educación y la participación comunitaria.",
    text2: "Buscamos informar a la población sobre problemas ambientales actuales y difundir prácticas sostenibles.",
    text3: "También queremos servir como un punto de apoyo para profesores, estudiantes e instituciones.",
    text4: "Nuestro compromiso es inspirar actitudes más responsables y apoyar iniciativas que marcan la diferencia.",
    titleEnvironment: "🌍 ¿Qué es el Medio Ambiente?",
    text5: "El medio ambiente es todo lo que existe a nuestro alrededor. Está formado por la naturaleza, como ríos, mares, bosques, animales y plantas, pero también incluye las ciudades, las casas y todo lo que los seres humanos han construido. 🌱",
    text6: "s muy importante porque nos brinda todo lo que necesitamos para vivir: el aire que respiramos, el agua que bebemos, los alimentos que comemos e incluso los lugares donde vivimos y estudiamos. Por eso, cuidar el medio ambiente es cuidar nuestra propia vida. 🌍",
    text7: "Cuando contaminamos, talamos los bosques o desperdiciamos recursos, dañamos la naturaleza y ponemos en riesgo el futuro del planeta. Por eso debemos preservarlo, ahorrar agua, separar la basura y plantar árboles. ¡Cada acción cuenta! 🍃",
    text8: "Proteger el medio ambiente es responsabilidad de todos. Si cada persona hace su parte, tendremos un mundo más saludable, hermoso y equilibrado para las próximas generaciones. 🌺🌳",
    newsTitle: "Noticias:",
    news1: "Incendios en el sur del Amazonas",
    news2: "Acumulación de basura en los ríos",
    news3: "Sequías en el noreste de Brasil",
    footer: "Redimensiona la ventana del navegador para ver cómo se ajusta el contenido."
  }
};

function changeLanguage() {
  const lang = document.getElementById("language").value;
  document.getElementById("menu-home").textContent = translations[lang].home;
  document.getElementById("menu-what").textContent = translations[lang].what;
  document.getElementById("menu-help").textContent = translations[lang].help;
  document.getElementById("menu-news").textContent = translations[lang].news;
  document.getElementById("title-goal").textContent = translations[lang].titleGoal;
  document.getElementById("text1").textContent = translations[lang].text1;
  document.getElementById("text2").textContent = translations[lang].text2;
  document.getElementById("text3").textContent = translations[lang].text3;
  document.getElementById("text4").textContent = translations[lang].text4;
  document.getElementById("title-environment").textContent = translations[lang].titleEnvironment;
  document.getElementById("text5").textContent = translations[lang].text5;
  document.getElementById("text6").textContent = translations[lang].text6;
  document.getElementById("text7").textContent = translations[lang].text7;
  document.getElementById("text8").textContent = translations[lang].text8;
  document.getElementById("news-title").textContent = translations[lang].newsTitle;
  document.getElementById("news1").textContent = translations[lang].news1;
  document.getElementById("news2").textContent = translations[lang].news2;
  document.getElementById("news3").textContent = translations[lang].news3;
  document.getElementById("footer-text").textContent = translations[lang].footer;
}