import { checkSolved, move, initialColours, BLANK } from '@/lib/puzzle';

//solved detection ----
// initialColours IS the solved layout (every solved index is 'gray'), so
// checkSolved should return true on it. This documents that fact.
console.log('solved detection on initialColours:', checkSolved(initialColours) === true ? 'PASS' : 'FAIL');

// legal move ----
// initialColours is solved, so move() returns null immediately by design.
console.log('move on solved board returns null:', move(initialColours, 1) === null ? 'PASS' : 'FAIL');

//  legal move on a genuinely unsolved fixture ----
// NOT solved. Blank is at index 0; tapping index 1 is a legal adjacent move.
const unsolved = [
    BLANK, 'white', 'white', 'white', 'white',
    'white', 'white', 'gray',  'white', 'white',
    'gray',  'gray',  'gray',  'gray',  'gray',
    'white', 'white', 'gray',  'white', 'white',
    'white', 'white', 'gray',  'white', 'white'
];
console.log('unsolved fixture is not solved:', checkSolved(unsolved) === false ? 'PASS' : 'FAIL');

const next = move(unsolved, 1);
console.log('legal move returns array:', Array.isArray(next) ? 'PASS' : 'FAIL');
console.log('blank moved to index 1:', next && next[1] === BLANK ? 'PASS' : 'FAIL');
console.log('old blank spot cleared:', next && next[0] !== BLANK ? 'PASS' : 'FAIL');

//tapping the blank itself does nothing ----
console.log('tapping the blank returns null:', move(unsolved, 0) === null ? 'PASS' : 'FAIL');

// edge wrap bug test
// Check blank at index 4  and index 5
// Tapping 4 must NOT pull the blank in from index 5
const wrapBoard = [
    'white', 'white', 'white', 'white', BLANK,
    BLANK,  'white', 'white', 'white', 'white',
    'white', 'white', 'white', 'white', 'white',
    'white', 'white', 'white', 'white', 'white',
    'white', 'white', 'white', 'white', 'white'
];
console.log('right-edge wrap blocked:', move(wrapBoard, 4) === null ? 'PASS' : 'FAIL');

function shuffleCopy(colours: string[]): string[] {
    const array = colours.slice();
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}