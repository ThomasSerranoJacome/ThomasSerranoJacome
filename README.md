<p><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ThomasSerranoJacome/ThomasSerranoJacome/main/assets/ciudad-perfil-noche.svg"><img alt="Thomas Serrano Jácome, desarrollador en formación" src="https://raw.githubusercontent.com/ThomasSerranoJacome/ThomasSerranoJacome/main/assets/ciudad-perfil-dia.svg" width="41.53846%" align="top"></picture><a href="#ficha-campustech" title="Ir a la ficha de CampusTech Hub"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ThomasSerranoJacome/ThomasSerranoJacome/main/assets/ciudad-campustech-noche.svg"><img alt="Ir a la ficha de CampusTech Hub" src="https://raw.githubusercontent.com/ThomasSerranoJacome/ThomasSerranoJacome/main/assets/ciudad-campustech-dia.svg" width="12.69230%" align="top"></picture></a><a href="#ficha-acme" title="Ir a la ficha de Acme School"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ThomasSerranoJacome/ThomasSerranoJacome/main/assets/ciudad-acme-noche.svg"><img alt="Ir a la ficha de Acme School" src="https://raw.githubusercontent.com/ThomasSerranoJacome/ThomasSerranoJacome/main/assets/ciudad-acme-dia.svg" width="11.53846%" align="top"></picture></a><a href="#ficha-cola" title="Ir a la ficha de Cola Virtual"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ThomasSerranoJacome/ThomasSerranoJacome/main/assets/ciudad-cola-noche.svg"><img alt="Ir a la ficha de Cola Virtual" src="https://raw.githubusercontent.com/ThomasSerranoJacome/ThomasSerranoJacome/main/assets/ciudad-cola-dia.svg" width="11.53846%" align="top"></picture></a><a href="#ficha-matchup" title="Ir a la ficha de MatchUp"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ThomasSerranoJacome/ThomasSerranoJacome/main/assets/ciudad-matchup-noche.svg"><img alt="Ir a la ficha de MatchUp" src="https://raw.githubusercontent.com/ThomasSerranoJacome/ThomasSerranoJacome/main/assets/ciudad-matchup-dia.svg" width="22.69230%" align="top"></picture></a></p>

[**Proyectos**](#proyectos-destacados) · [**Trayectoria**](#trayectoria) · [**Laboratorio**](#laboratorio) · [**Contacto**](#contacto)

Soy estudiante de Desarrollo de Software en **Campuslands**, en Bucaramanga. Me gusta entender cómo funcionan las cosas por dentro y convertir lo que aprendo en proyectos útiles. Busco mi primera oportunidad como desarrollador junior en backend, datos o automatización.

[**Girar la maqueta en 3D**](https://github.com/ThomasSerranoJacome/ThomasSerranoJacome/blob/main/assets/ciudad.stl) · Toca un edificio para abrir su ficha. La altura refleja los commits y las ventanas encendidas señalan actividad en los últimos 30 días.

## Proyectos destacados

### Campus Pulse

![Campus Pulse, proyecto colaborativo de espacios, reservas y recursos](./assets/ficha-campus-pulse.svg)

En la hackatón de Campuslands construimos una aplicación para organizar espacios, reservas, recursos e incidencias. **Mi aporte** fue trabajar con los datos oficiales y participar en las pruebas de datos y fechas.

`Node.js` · `Express` · `JavaScript` · `QA y datos` · [**Explorar la demostración en mi portafolio**](https://thomasserranojacome.github.io/PORTAFOLIO-WEB-THOMASSERRANO/#proyectos)

### Galería de código

<table>
  <tbody>
    <tr>
      <td width="50%">
        <a name="ficha-campustech"></a><a href="https://github.com/ThomasSerranoJacome/CampusTech_hub"><img width="438" src="./assets/ficha-campustech.svg" alt="CampusTech Hub · flujo del navegador a la base de datos"></a>
        <p>Gestión de talleres, mentorías e inscripciones. Desarrollé el módulo de talleres y documenté sus endpoints.</p>
        <a href="https://github.com/ThomasSerranoJacome/CampusTech_hub">Ver código</a> · <a href="https://github.com/ThomasSerranoJacome/CampusTech_hub/blob/main/docs/README-Thomas.md">Mi aporte</a>
      </td>
      <td width="50%">
        <a name="ficha-acme"></a><a href="https://github.com/ThomasSerranoJacome/ProyectoAcmeschool_JavaScript_Ca-izares_Serrano_Carvajal"><img width="438" src="./assets/ficha-acme.svg" alt="Acme School · usuarios y evaluaciones"></a>
        <p>Plataforma educativa colaborativa para gestionar usuarios, exámenes y evaluaciones.</p>
        <a href="https://github.com/ThomasSerranoJacome/ProyectoAcmeschool_JavaScript_Ca-izares_Serrano_Carvajal">Ver código</a> · JavaScript y Web Components
      </td>
    </tr>
    <tr>
      <td width="50%">
        <a name="ficha-cola"></a><a href="https://github.com/ThomasSerranoJacome/n8n-workflow"><img width="438" src="./assets/ficha-cola.svg" alt="Cola Virtual · etapas de un turno"></a>
        <p>Registro y seguimiento de turnos con panel de administración y un flujo exportado de n8n.</p>
        <a href="https://github.com/ThomasSerranoJacome/n8n-workflow">Ver código</a> · JavaScript y n8n
      </td>
      <td width="50%">
        <a name="ficha-matchup"></a><a href="https://github.com/ThomasSerranoJacome/MatchUp-Pagina-Web-"><img width="438" src="./assets/ficha-matchup.svg" alt="MatchUp · catálogo de camisetas de fútbol"></a>
        <p>Catálogo de camisetas de fútbol con diseño adaptable a móvil y escritorio.</p>
        <a href="https://github.com/ThomasSerranoJacome/MatchUp-Pagina-Web-">Ver código</a> · HTML y CSS
      </td>
    </tr>
  </tbody>
</table>

<details>
<summary><strong>Sigue una consulta de CampusTech hasta PostgreSQL</strong></summary>

![Flujo animado de la consulta al catálogo de CampusTech Hub](./assets/portada-thomas.svg)

El navegador consulta `GET /api/workshops`. Spring Boot recibe los filtros, el servicio aplica la lógica del catálogo y el repositorio consulta PostgreSQL. La respuesta vuelve al frontend como JSON.

</details>

## Trayectoria

![Ruta de aprendizaje desde Python y Java hasta SQL, Spring Boot y n8n](./assets/ruta-backend.svg)

| Área | Dónde la he aplicado |
| --- | --- |
| **Backend y datos** | Java, Spring Boot, SQL, PostgreSQL, Swagger y Docker Compose en CampusTech Hub. También he trabajado con MySQL y DBeaver en talleres. |
| **Desarrollo web** | HTML, CSS, JavaScript y Web Components en Acme School, Cola Virtual y MatchUp. |
| **Automatización y colaboración** | n8n, webhooks, Git y GitHub. En Campus Pulse colaboré en el trabajo con datos y pruebas. |

**Campuslands** · Técnico en Desarrollo de Software · Desde febrero de 2026  
**Colegio técnico** · Técnico especializado en Gestión Empresarial · Finalizado en noviembre de 2025

<details>
<summary><strong>Mis primeros proyectos en Python y Java</strong></summary>

- **Daily Expense Simulator** · Aplicación en Python para registrar y simular gastos diarios.
- **Java Shopping Cart** · Proyecto de programación orientada a objetos con clases, encapsulamiento y menús interactivos. Practiqué herencia, polimorfismo, interfaces y genéricos durante mi formación en Java.
- **Herramientas de desarrollo** · VS Code, IntelliJ IDEA, NetBeans y DBeaver.

</details>

## Laboratorio

[**Jugar Bug Hunt**](https://thomasserranojacome.github.io/PORTAFOLIO-WEB-THOMASSERRANO/#arcade) · [**Explorar la terminal interactiva**](https://thomasserranojacome.github.io/PORTAFOLIO-WEB-THOMASSERRANO/#terminal)

### Contribuciones en movimiento

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ThomasSerranoJacome/ThomasSerranoJacome/main/assets/serpiente-oscuro.svg">
  <img alt="Serpiente animada recorriendo mi calendario real de contribuciones a GitHub" src="https://raw.githubusercontent.com/ThomasSerranoJacome/ThomasSerranoJacome/main/assets/serpiente.svg" width="1040">
</picture>

## Contacto

Estoy abierto a oportunidades junior, colaboraciones y comentarios sobre mis proyectos. [**Escríbeme por correo**](mailto:thomasserranojacome@gmail.com) · [**Visita mi portafolio completo**](https://thomasserranojacome.github.io/PORTAFOLIO-WEB-THOMASSERRANO/)
