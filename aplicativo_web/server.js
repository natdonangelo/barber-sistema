const express = require('express')

class Server
{
    app

    constructor()
    {
        this.app = express()
      
    }

listen()
    {
        this.app.listen(this.port, () => {
            console.log("Servidor Online...")
        })
    }

}
module.exports = new Server(3000)