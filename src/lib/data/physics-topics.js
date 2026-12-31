// Names and introductions of the physics topics: /physics, /physics/<id>, and practice.
// The answers in each topic are in physics-notes.js under the same id.
export const topics = [
  { id: 'motion', title: 'Motion and Forces', short: 'Motion', intro: [
    "This is the part of physics you can feel: pushing, spinning, falling, and swinging. Most of it goes back to Galileo and Newton, and it is still what engineers use for bridges, cars, and spacecraft.",
    "Many of these ideas come in pairs, one for straight lines and one for turning. Force goes with torque, momentum with angular momentum, and mass with moment of inertia. If a clue mentions an axis, a pivot, or a spin, think of the turning version." ] },
  { id: 'fluids', title: 'Fluids and Surfaces', short: 'Fluids', intro: [
    "A fluid is anything that flows, so air counts as well as water. This topic covers why ships float and planes fly, and also the odd things that happen at the surface of a liquid.",
    "When you read a clue, ask what is doing the work. Pressure points to Pascal, Archimedes, or Bernoulli. A surface pulling on itself points to surface tension, capillary action, or the Marangoni effect. Resistance to flowing points to viscosity." ] },
  { id: 'heat', title: 'Heat and Matter', short: 'Heat', intro: [
    "Heat is the jiggling of particles, and temperature measures how strong the jiggling is. From that one idea you get melting, boiling, engines, refrigerators, and the reason time seems to run only one way.",
    "Look for the difference between heat moving and matter changing. Conduction, convection, and radiation are ways of moving. Latent heat, sublimation, and supercooling are about changing state. Names such as Boltzmann, Wien, and Carnot usually come in the later clues." ] },
  { id: 'waves', title: 'Waves, Sound, and Light', short: 'Waves', intro: [
    "Sound, light, and ripples on a pond follow many of the same rules. They bounce, bend, spread out, and add together. Once you know how one kind of wave behaves, you can often guess what another will do.",
    "The answers here are easy to mix up. Reflection is bouncing off, refraction is bending while passing into something new, diffraction is spreading around an edge, and dispersion is colors separating. Interference is what happens when two waves meet." ] },
  { id: 'electricity', title: 'Electricity and Magnetism', short: 'Electricity', intro: [
    "Electricity and magnetism turned out to be two sides of one thing. A moving charge makes a magnetic field, and a changing magnetic field pushes charges around. Motors, generators, radio, and wireless chargers all follow from that.",
    "There are many laws and effects with people's names here. It helps to sort them: Coulomb is charges pushing, Ohm and Kirchhoff are circuits, Faraday and Lenz are changing magnetic fields, and Hall, Seebeck, and Meissner are things that happen inside a material." ] },
  { id: 'quantum', title: 'Quantum Physics', short: 'Quantum', intro: [
    "At the scale of atoms, things stop behaving like small versions of everyday objects. Particles act like waves, some quantities come only in fixed steps, and measuring something changes it. It sounds strange, but it is among the best tested ideas in science.",
    "Clues about light knocking out electrons point to the photoelectric effect. Clues about not being able to know two things at once point to the uncertainty principle. Clues about two distant particles giving matching results point to entanglement." ] },
  { id: 'nuclear', title: 'Nuclear and Particle Physics', short: 'Nuclear', intro: [
    "This topic goes inside the atom, to the nucleus and the particles it is made of. It explains why some atoms fall apart, how the Sun shines, and what everything is built from at the smallest scale we can measure.",
    "Fission splits heavy nuclei, and fusion joins light ones. In alpha decay a nucleus throws out two protons and two neutrons together, and in beta decay a neutron or proton changes into the other. If a clue mentions the Large Hadron Collider, think of the Higgs boson." ] },
  { id: 'space', title: 'Relativity and the Universe', short: 'Space', intro: [
    "Einstein showed that space and time stretch, bend, and depend on who is measuring. Those ideas matter most for things that are very fast, very heavy, or very far away, which is most of the universe.",
    "Special relativity is about speed, and general relativity is about gravity. Dark matter and dark energy are different things: the first is unseen stuff that pulls galaxies together, and the second is whatever is making the universe expand faster." ] }
]
export const topicById = Object.fromEntries(topics.map(t => [t.id, t]))
export const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-')
