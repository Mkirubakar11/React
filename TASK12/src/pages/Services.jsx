function Services() {
  const services = [
    {
      title: "Student Management",
      description:
        "Manage and organize student information easily."
    },
    {
      title: "Online Learning",
      description:
        "Access educational resources and learning materials."
    },
    {
      title: "Performance Tracking",
      description:
        "Track student progress and academic performance."
    }
  ];

  return (
    <section className="page-container">

      <p className="small-title">OUR SERVICES</p>

      <h1>What We Offer</h1>

      <div className="service-grid">

        {services.map((service, index) => (
          <div className="service-card" key={index}>

            <h2>{service.title}</h2>

            <p>{service.description}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Services;