import Header from "../components/Header";
import Card from "../components/Card";
import CTA from "../components/CTA";

const Home = () => (
  <>
    <Header />

    <section>
      <h2>¿Por qué elegir Oasisdev?</h2>
      <div className="grid">
        <Card title="Software 100% a Medida" text="Desarrollamos soluciones adaptadas exactamente a tus necesidades." />
        <Card title="Enfoque en Resultados" text="Cada proyecto mejora la eficiencia y rentabilidad." />
        <Card title="Tecnología Moderna" text="Buenas prácticas y arquitectura escalable." />
        <Card title="Acompañamiento Continuo" text="Soporte antes, durante y después." />
      </div>
    </section>

    <CTA />
  </>
);

export default Home;
