const path = "./input_day_one.txt";
const file = Bun.file(path);
const text = await file.text();

function parseSequence(text) {
	let parsedSeq = [];
	const rotations = text?.split("\n")?.filter(n => n);

	for(let rotation of rotations) {
		if(rotation[0] === 'R') {
			// 'R' means turned right or +ve, drop the sign
			parsedSeq.push(parseInt(rotation.replace('R','')));
		} else {
			// 'L' means turned left or -ve, replace with -ve
			parsedSeq.push(parseInt(rotation.replace('L','-')));
		}
	}
	return parsedSeq;
}

function main() {
	let zeroCount = 0;
	let STARTING_POS = 50;
	const DIAL_MIN = 0;
	const DIAL_MAX = 99;
	const parsedRotations = parseSequence(text);

	for(let rotation of parsedRotations) {

		let pointingAt = STARTING_POS;
//		console.log("starting:", STARTING_POS);
		let offset = STARTING_POS + rotation;

		// circular counting (0..99 then 0 again and so on)
		// if falls in range -> its fine
		// if less that min -> max - remainder 
		// if more than max -> remainder
	//	if(offset >= DIAL_MIN && offset <= DIAL_MAX) {
	//		pointingAt = offset; 
	//	} else if(offset < DIAL_MIN) {
	//		//oopsie: modulo in JS returns negative
	//		// pointingAt = DIAL_MAX + (offset % (DIAL_MAX + 1)) 
	//		// le edge case: when offset -100
	//		let distance = Math.abs(offset) % (DIAL_MAX + 1);
	//		pointingAt = ((DIAL_MAX + 1) - distance) % 100;
	//	} else {
	//		pointingAt = offset % (DIAL_MAX + 1);
	//	}
	//	console.log("pointing at:", pointingAt);

		// wow, le normalize modulo N
		pointingAt = (offset % (DIAL_MAX + 1) + (DIAL_MAX + 1)) % (DIAL_MAX + 1);

		STARTING_POS = pointingAt;
//		console.log("rotation:", rotation);
//		console.log("pointing at:", pointingAt);
		if(pointingAt === 0) {
			zeroCount++;
		}
	}

	return zeroCount;
}


const solution = main();
console.log(solution);
