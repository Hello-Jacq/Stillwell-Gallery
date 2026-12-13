<script>
import magnolia from '../assets/images/magnolia.jpg'
import waterLilies from '../assets/images/water-lilies.jpg'
import pantheon from '../assets/images/pantheon.jpg'

export default {
  data() {
    return {
      // These local records keep the homepage independent of the Stage 3 API.
      works: [
        {
          id: '1934.136', title: 'Magnolia', artist: 'Mary Altha Nims',
          image: magnolia, alt: 'White magnolia blossom with three green leaves on ivory paper.',
        },
        {
          id: '1960.81', title: 'Water Lilies (Agapanthus)', artist: 'Claude Monet',
          image: waterLilies, alt: 'Pale water lilies float among violet, blue and green reflections on a pond.',
        },
        {
          id: '1922.5', title: 'Views of Rome: The Pantheon', artist: 'Giovanni Battista Piranesi',
          image: pantheon, alt: 'Etching of the Pantheon’s columned entrance and dome in Rome.',
        },
      ],
    }
  },
}
</script>

<template>
  <section class="mx-auto grid max-w-[1440px] lg:grid-cols-2" aria-labelledby="intro">
    <div class="flex flex-col justify-center px-[22px] py-11 sm:px-10 lg:px-[58px]">
      <h1 id="intro" class="font-display text-[clamp(2rem,9vw,2.55rem)] lg:text-[clamp(2.55rem,5vw,4.6rem)] leading-[1.08]">
        Art, thoughtfully<br /> chosen.
      </h1>
      <p class="mt-6 leading-7">A considered collection for spaces with character.</p>
      <a href="#gallery" class="mt-8 inline-flex min-h-14 items-center justify-center rounded-sm bg-oxblood px-8 py-3 text-center font-bold text-paper hover:underline sm:w-72">
        Find your collection
      </a>
    </div>
    <div class="room">
      <img class="framed" src="../assets/images/pantheon.jpg" width="900" height="626"
        alt="Piranesi’s Pantheon framed above a stone console beside a vase of red branches." />
      <a target="_blank" rel="noopener noreferrer" class="credit absolute right-2 bottom-2 max-w-[95%] bg-paper px-2 py-1"
        href="https://www.clevelandart.org/art/1922.5">
        Source: The Cleveland Museum of Art · CC0 <span aria-hidden="true">↗</span><span class="sr-only"> — The Pantheon (opens in a new tab)</span>
      </a>
    </div>
  </section>

  <section id="gallery" tabindex="-1" class="bg-oxblood font-bold text-paper" aria-labelledby="collection">
    <div class="wrap py-10">
      <h2 id="collection" class="heading mb-8 flex items-center gap-6">
        The curated collection <span class="h-px flex-1 bg-bronze"></span>
      </h2>
      <div class="grid gap-7 md:grid-cols-3 md:gap-6">
        <figure v-for="work in works" :key="work.id"
          class="grid grid-cols-[38%_1fr] items-center gap-[15px] md:block">
          <div class="grid place-items-center md:mb-6 md:h-[24vw] md:max-h-[350px]">
            <img :src="work.image" :alt="work.alt" class="framed max-h-[42vw] md:max-h-[min(24vw,350px)]" />
          </div>
          <figcaption>
            <h3 class="text-lg leading-snug">{{ work.title }}</h3>
            <p class="mt-2 text-sm">{{ work.artist }}</p>
            <a target="_blank" rel="noopener noreferrer" class="credit mt-3 inline-block" :href="'https://www.clevelandart.org/art/' + work.id">
              Source: The Cleveland Museum of Art · CC0 <span aria-hidden="true">↗</span><span class="sr-only"> — {{ work.title }} (opens in a new tab)</span>
            </a>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="wrap grid gap-6 py-12 md:grid-cols-2" aria-labelledby="approach">
    <h2 id="approach" class="heading max-w-sm">A considered approach to collecting</h2>
    <div class="leading-7">
      <p>Stillwell Gallery brings together fine art prints for the spaces you live in. Our collection pairs botanical studies, garden scenes and architectural prints from The Cleveland Museum of Art.</p>
      <a href="#gallery" class="mt-4 inline-block font-bold underline underline-offset-4">Explore the collection</a>
    </div>
  </section>
</template>
