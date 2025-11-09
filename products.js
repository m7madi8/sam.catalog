// Product Data for SAMAR Wooden Tables
const PRODUCTS = [
    {
        id: 1,
        name: "The Contour",
        category: "Dining Table",
        shape: "round",
        tag: "Signature Piece",
        description: "A striking round table featuring deep black wood with grey and white splatter accents, mimicking the natural veining of marble. The organic pattern creates a dramatic focal point for any living space. Custom design and dimensions available upon request.",
        specs: {
            "Material": "Solid walnut wood",
            "Design": "Custom made to order",
            "Finish": "Matte epoxy resin"
        },
        story: "Inspired by the timeless elegance of Italian marble, this piece captures the raw beauty of natural stone through carefully applied layers of paint. Each splatter is intentional yet spontaneous, resulting in a unique pattern that will never be replicated.",
        images: ["1.jpg"]
    },
    {
        id: 2,
        name: "Serene Side Table",
        category: "Side Table",
        shape: "square",
        tag: "Limited Edition",
        description: "An elegant square side table with warm golden and cream tones splattered across rich brown wood. The finish catches light beautifully, creating subtle shimmer throughout the day. Custom design and dimensions available upon request.",
        specs: {
            "Material": "Solid oak wood",
            "Design": "Custom made to order",
            "Finish": "Semi-gloss epoxy"
        },
        story: "This piece was born from watching sunrise over desert landscapes, where warm golden light transforms the earth. The splatter technique allows each color to interact naturally, just as morning light dances across sand dunes.",
        images: ["2.jpg"]
    },
    {
        id: 3,
        name: "Elara Dining",
        category: "Formal Dining Table",
        shape: "rectangular",
        tag: "New Arrival",
        description: "A sophisticated rectangular table with blue and turquoise splatters on light ash wood. The color gradient evokes the serene movement of ocean waves. Custom design and dimensions available upon request.",
        specs: {
            "Material": "Solid ash wood",
            "Design": "Custom made to order",
            "Finish": "High-gloss epoxy"
        },
        story: "The Mediterranean coast inspired this design—where azure waters meet sandy shores. The varying intensities of blue create depth and movement, bringing a calming presence to entrance halls or living rooms.",
        images: ["3.jpg"]
    },
    {
        id: 4,
        name: "Flow Coffee Table",
        category: "Coffee Table",
        shape: "rectangular",
        tag: "Custom Commission",
        description: "A commanding coffee table featuring deep green and earth-tone splatters on dark walnut. The organic pattern suggests moss-covered stones and forest undergrowth. Custom design and dimensions available upon request.",
        specs: {
            "Material": "Solid walnut wood",
            "Design": "Custom made to order",
            "Finish": "Matte epoxy resin"
        },
        story: "Drawing inspiration from ancient forests, this piece celebrates the beauty of natural decay and growth. The splatter pattern mimics how moss and lichen naturally decorate stone surfaces over centuries.",
        images: ["4.jpg"]
    },
    {
        id: 5,
        name: "Whisper Table",
        category: "Dining Table",
        shape: "round",
        tag: "One of a Kind",
        description: "A minimalist round table with cool grey and white tones on light birch wood. The subtle splatter pattern evokes frost crystals on stone. Custom design and dimensions available upon request.",
        specs: {
            "Material": "Solid birch wood",
            "Design": "Custom made to order",
            "Finish": "Satin epoxy"
        },
        story: "Inspired by Scandinavian winters where frost transforms ordinary surfaces into works of art. The restrained color palette allows the wood's natural grain to shine through.",
        images: ["5.jpg"]
    },
    {
        id: 6,
        name: "Copper Sunset",
        category: "Side Table",
        shape: "round",
        tag: "Best Seller",
        description: "A warm and inviting round side table featuring copper, rust, and cream tones on cherry wood. The metallic accents catch and reflect ambient light.",
        specs: {
            "Material": "Solid cherry wood",
            "Diameter": "50 cm",
            "Height": "55 cm",
            "Finish": "Semi-gloss epoxy",
            "Weight": "15 kg"
        },
        story: "This design captures the fleeting moments of sunset when the sky turns to copper and gold. The splatter technique allows the metallic pigments to settle naturally, creating organic patterns.",
        images: []
    }
];

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PRODUCTS };
}
