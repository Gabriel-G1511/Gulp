const imagemin = require('gulp-imagemin');
const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const uglify = require('gulp-uglify');

function compileSass() {
    return gulp.src('source/styles/*.scss')  // pega todos os arquivos SCSS
        .pipe(sass().on('error', sass.logError)) // compila SASS e mostra erro se houver
        .pipe(gulp.dest('./build/css')); // salva o CSS compilado
}
function minifyJs(){
    return gulp.src('source/scripts/*.js') // pega todos os arquivos JS
        .pipe(uglify())// minifica o JS
        .pipe(gulp.dest('./build/js')); // salva o JS minificado
}
function optimizeImages() {
    return gulp.src('source/images/*') // pega todas as imagens
        .pipe(imagemin()) // otimiza as imagens
        .pipe(gulp.dest('./build/images')); // salva as imagens otimizadas
}

exports.compileSass = compileSass;
exports.minifyJs = minifyJs;
exports.optimizeImages = optimizeImages;
exports.default = gulp.parallel(compileSass, minifyJs, optimizeImages);