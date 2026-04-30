class UsuarioController{

    index(req, res){
        res.render({msg: "/UsuarioView"})
    }

}


module.exports = new UsuarioController ()