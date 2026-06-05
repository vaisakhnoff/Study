//Find for each user the longest continuous streak where difference ≤ 5 minutes

 let  times = [
  { user: "A", time: "10:00" },
  { user: "A", time: "10:04" },
  { user: "A", time: "10:10" },
  { user: "B", time: "09:00" },
  { user: "B", time: "09:03" }
]



function find(times){
  const toMinutes = (t) => {
    const [hh,mm] = t.split(":").map(Number);
    return hh * 60 + mm;
  }

  // group times by user
  const byUser = times.reduce((acc, {user, time}) => {
    acc[user] = acc[user] || [];
    acc[user].push(time);
    return acc;
  }, {});

  const result = {};

  Object.keys(byUser).forEach(user => {
    const timesArr = byUser[user].slice().sort((a,b)=> toMinutes(a) - toMinutes(b));

    let maxStreak = 0;
    let maxStreakTimes = [];

    let currStreakTimes = [timesArr[0]];

    for(let i = 1; i < timesArr.length; i++){
      const prev = toMinutes(timesArr[i-1]);
      const curr = toMinutes(timesArr[i]);
      if(curr - prev <= 5){
        currStreakTimes.push(timesArr[i]);
      } else {
        if(currStreakTimes.length > maxStreak){
          maxStreak = currStreakTimes.length;
          maxStreakTimes = currStreakTimes.slice();
        }
        currStreakTimes = [timesArr[i]];
      }
    }

    // final check
    if(currStreakTimes.length > maxStreak){
      maxStreak = currStreakTimes.length;
      maxStreakTimes = currStreakTimes.slice();
    }

    result[user] = { maxStreak, streakTimes: maxStreakTimes };
  });

  return result;
}
// {
//   A: {
//     maxStreak: 2,
//     streakTimes: ["10:00", "10:04"]
//   },
//   B: {
//     maxStreak: 2,
//     streakTimes: ["09:00", "09:03"]
//   }
// }
