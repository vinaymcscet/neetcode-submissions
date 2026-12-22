class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        let fleets = 0, lastTime = 0;
        let cars = position.map((p, i) => [p, speed[i]])
        cars.sort((a, b) => b[0]-a[0]);

        for(let [p, s] of cars) {
            let time = (target - p)/s;
            if(time > lastTime) {
                fleets++;
                lastTime = time;
            } 
        }
        return fleets;
    }
}
