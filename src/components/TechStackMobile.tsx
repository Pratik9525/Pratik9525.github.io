const techLogos = [
  { src: "/images/java.avif", alt: "Java" },
  { src: "/images/springboot.avif", alt: "Spring Boot" },
  { src: "/images/React.avif", alt: "React" },
  { src: "/images/javascript.webp", alt: "JavaScript" },
  { src: "/images/typescript.webp", alt: "TypeScript" },
  { src: "/images/node.webp", alt: "Node.js" },
  { src: "/images/express.webp", alt: "Express" },
  { src: "/images/mongo.webp", alt: "MongoDB" },
  { src: "/images/mysql.webp", alt: "MySQL" },
  { src: "/images/docker.avif", alt: "Docker" },
  { src: "/images/Kubernetes1.avif", alt: "Kubernetes" },
  { src: "/images/Ansible.avif", alt: "Ansible" },
  { src: "/images/aws.avif", alt: "AWS" },
  { src: "/images/DataDog.avif", alt: "DataDog" },
  { src: "/images/Firebase.avif", alt: "Firebase" },
  { src: "/images/Flutter.avif", alt: "Flutter" },
  { src: "/images/Grafana.avif", alt: "Grafana" },
  { src: "/images/HELM.avif", alt: "Helm" },
  { src: "/images/helm1.avif", alt: "Helm" },
  { src: "/images/jenkins.avif", alt: "Jenkins" },
  { src: "/images/Terraform.avif", alt: "Terraform" },
  { src: "/images/Prometheus.avif", alt: "Prometheus" },
  { src: "/images/python.avif", alt: "Python" },
];

const TechStackMobile = () => {
  return (
    <section className="techstack-mobile" id="techstack" aria-label="Tech stack">
      <h2>My Tech Stack</h2>
      <div className="techstack-grid">
        {techLogos.map((logo) => (
          <div className="techstack-item" key={logo.alt}>
            <img
              src={logo.src}
              alt={logo.alt}
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStackMobile;
