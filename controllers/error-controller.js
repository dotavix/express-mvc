const error404 = (req, res) => {
  res
    .status(404)
    .render("error", {
      title: "Error 404 not found",
      message: "La página que estas buscando no existe",
    });
};

export default {
  error404,
};
