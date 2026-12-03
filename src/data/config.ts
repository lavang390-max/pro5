const config = {
  title: "Ngoc Thang | Full-Stack Developer",
  description: {
    long: "Explore the portfolio of Ngoc Thang, a full-stack developer and creative technologist specializing in interactive web experiences, 3D animations, and innovative projects. Discover my latest work, skills, and interactive 3D keyboard showcase.",
    short:
      "Discover the portfolio of Ngoc Thang, a full-stack developer creating interactive 3D web experiences and modern applications.",
  },
  keywords: [
    "Ngoc Thang",
    "portfolio",
    "full-stack developer",
    "creative technologist",
    "web development",
    "3D animations",
    "interactive websites",
    "web design",
    "GSAP",
    "React",
    "Next.js",
    "Spline",
    "Framer Motion",
  ],
  author: "Ngoc Thang",
  email: "lavang390@gmail.com",
  phone: "0942368039",
  site: "https://ngocthang.site",
  resumeUrl:
    "https://drive.google.com/file/d/1O97WCk2DrO9x6SHOqf7LvRbmHkMgGIb4/view?usp=sharing",
  // Tạm khóa nút Resume. Đổi thành true khi link Resume đã sẵn sàng.
  resumeEnabled: false,

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "https://x.com/lavang390",
    linkedin: "https://www.linkedin.com/in/ng%E1%BB%8Dc-th%E1%BA%AFng-3a83763aa/",
    instagram: "https://www.instagram.com/21.th08/",
    facebook: "https://www.facebook.com/ngthua218",
    github: "https://github.com/lavang390-max",
  },
};
export { config };
