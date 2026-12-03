const stepValue: { [key: string]: number } = {
	o: 1,
	y: 2,
	g: 3,
	b: 4,
	v: 5,
	r: 6,
};

function calculateDistanceTravelled(instructionList: string[]) {
	let totalDistanceMoved = 0;
	instructionList.forEach((spot, index, arr) => {
		const distanceMoved =
			stepValue[spot] - (stepValue[arr[index - 1]] ?? stepValue.r);
		totalDistanceMoved +=
			distanceMoved <= 0 ? distanceMoved + 6 : distanceMoved;
	});
	return totalDistanceMoved;
}

const instructions = Array.from(
	"ggrrogvobgovroggbvrbgvogbbbgrbrbrbrbgoorggborbvbgggvrrbvovgboggbbororgrbovgbrrorrobrrobvrvrrgrbbbbrggorbrrggggrgobrvrgrggrorggrrgrrggrrrogorrrrrbobrrobrorvrovggvgobbrgrbogbrvrgobbbbrrgovrrbgrvvgvbggrrrrgbvggogorbrvrrobbrrrgvggogrogbboorrbbrbbbrgrrbrgorborrbvrrbrvbrrborbbrrvrrbbobrvbbgbrovrggogrrgbgvoobrbbrgborbgrvvgrrogrvgbobvvbvbgrgrggrobororooorrogrbgbobrvorgbroobbovrrrrbvrbbbbgrbrrrrogrgboobbbrrborgbboobgroorgorbrggogorvbbrgggvbrbvvbrbvrbbggbggrrrgorrgrooggbobbbovrgborgrbrobrogbbbbrrovggvbrbrovbbrggvrvbvrbbgrovrgggbbvoooggggggbobboorobrbvgrgroovoobrvgrrorgboorovbobbvobrgrobrrrrbgrgrbrbobbbrrovrvoogbvgrorvggogbrgrgvbvgobggrbgrbogrbobobgrggrrrgborggoobbovrgbobbvororbgggrbgbbbbobobborovbrbbbvgrrgobrorbbrboggvbbgbrbogvogorvrvrgovgrggrrvvgrggbgbborbrborbrbggogrbrgbgbvbbgorrrbovbbgogrgrroborborvgbrrgvggbrbgrgbbrrrroggbvobrbrgobgrrgvggrborrrvrgobrrgobvggvbobgbrrbgoogobgvobbrbovobgorrgbbgbbgrrrvbvbgrovgrrbovovgrrgogrvboroorvrbrbrorbgrrbrrobbovgvrrborrgvbbroorggvoggrgbrbggrgbbvggrgrgrbvoogrgrbrvgbvbovbgborrr",
);

const part1 = () => calculateDistanceTravelled(instructions);
const part2 = () => {
	instructions.sort((a, b) => stepValue[b] - stepValue[a]);
	return calculateDistanceTravelled(instructions);
};

console.log(part1());
console.log(part2());
