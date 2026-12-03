const printDate = (req, res, next) => {
      if(req.method=="GET")
        console.log(`Current date: ${new Date()}`);
    next();
};

export default printDate;