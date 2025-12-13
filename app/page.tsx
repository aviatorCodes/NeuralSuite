import ParticleOrb from "@/components/particle-orb";
import Footer from "@/components/Footer";
import FeaturedArticles from "@/components/FeaturedArticles";
import ScrollFeatured from "@/components/scrollFeatured";



export default function HomePage() {
  return (
    <div className="home-container">
      <ParticleOrb />

      <section className="scroll-section hero">
        <h1 className="title">Neural Hive</h1>
        <p className="subtitle">
          AI/ML club at PES University, Electronic City, provides students with
          opportunities to learn, innovate, and grow in the fields of machine
          learning and artificial intelligence.
        </p>
        <ScrollFeatured />
      </section>

      <section className="scroll-section section" id="featured-articles">
        <FeaturedArticles />
      </section>

      <section className="scroll-section section activities-section">
        <div className="content-wrapper">
          <h2 className="section-heading">Origin</h2>
          <p className="section-text">
            Founded in 2023 by a group of passionate CSE students, Neural Hive emerged from a simple observation: while AI was transforming industries globally, students lacked hands-on experience with real-world AI applications.
            <br></br>
            <br></br>
            What started as informal study groups discussing neural network architectures has evolved into PESU EC's most dynamic technical club, with over 30 active members working on cutting-edge projects from disaster-response robots to ethical AI frameworks.
            <br></br>
            <br></br>
            Today, we're not just learning about AI, we're building it, questioning it, and ensuring it serves humanity's best interests.
          </p>
        </div>
        <div className="activities-footer">
          <Footer />
        </div>
      </section>
    </div>
  );
}
