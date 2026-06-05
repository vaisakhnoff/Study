
const rateLimiter = (limit = 6, winowMs = 60000) =>{
    const store = {};

    return (req,res,next)=>{
        const ip = req.ip;

        const now = Date.now();


        store[ip] = (store[ip] || []).filter(t=>now -t < winowMs);

        if(store[ip].length >= limit){
            return  res.send("Too many requestes");
        }

           store[ip].push(now);
        next();
    }
}