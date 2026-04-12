import './style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <main class="landing-screen">
    <div class="sky-layer sky-layer-top"></div>
    <div class="sky-layer sky-layer-mid"></div>
    <div class="sky-layer sky-layer-bottom"></div>
    <div class="horizon-glow" aria-hidden="true"></div>

    <div class="stars" aria-hidden="true">
      <span class="star star-a"></span>
      <span class="star star-b"></span>
      <span class="star star-c"></span>
      <span class="star star-d"></span>
      <span class="star star-e"></span>
      <span class="star star-f"></span>
      <span class="star star-g"></span>
      <span class="star star-h"></span>
    </div>

    <div class="clouds" aria-hidden="true">
      <span class="cloud cloud-a"></span>
      <span class="cloud cloud-b"></span>
      <span class="cloud cloud-c"></span>
      <span class="cloud cloud-d"></span>
      <span class="cloud cloud-e"></span>
      <span class="cloud cloud-f"></span>
      <span class="cloud cloud-g"></span>
    </div>

    <section class="title-scene">
      <section class="hero-panel">
        <div class="hero-content">
          <p class="eyebrow">Storygame intro</p>
          <h1><span>Marta's</span><span>18</span></h1>
          <p class="subtitle">A retro birthday adventure built for mobile.</p>
          <button class="start-button" type="button">Start</button>
        </div>
      </section>
    </section>

    <div class="ground" aria-hidden="true"></div>
  </main>
`
