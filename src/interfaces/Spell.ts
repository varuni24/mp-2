export interface Spell {
    id: string;
    attributes: {
        name: string;
        category: string;
        effect: string;
        hand: string;
        image: string;
    };
}
