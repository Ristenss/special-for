const HtmlWebpackPlugin = require('html-webpack-plugin')

function createPages(template, filename, chunks) {
  return new HtmlWebpackPlugin({
    template: template,
    filename: filename,
    chunks: chunks,
    favicon: './src/images/favicon.png'
  })
}

const htmlPages = [
  createPages('./src/index.html', './index.html', ['index', 'specialfo', 'home']),
  createPages('./src/pages/about.html', './about.html', ['index', 'specialfo']),
  createPages('./src/pages/styleguide.html', './styleguide.html', ['index', 'specialfo']),
  createPages('./src/pages/placeholder.html', './placeholder.html', ['index', 'specialfo']),
  createPages('./src/pages/events.html', './events.html', ['index', 'events']),
  createPages('./src/pages/events/event1.html', './events/event1.html', ['index']),
  createPages('./src/pages/events/event2.html', './events/event2.html', ['index']),
  createPages('./src/pages/events/event3.html', './events/event3.html', ['index']),
  createPages('./src/pages/game-diceduel.html', './game-diceduel.html', ['index','game-dicecuel']),
  createPages('./src/pages/quiz.html', './quiz.html', ['index','quiz']),
]

module.exports = htmlPages
