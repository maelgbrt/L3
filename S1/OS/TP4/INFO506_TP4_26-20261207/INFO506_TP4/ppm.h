#ifndef H_PIXMAP
#define H_PIXMAP

#include <stdio.h>
#include <stdlib.h>
#include <fcntl.h>
#include <sys/mman.h>
#include <sys/stat.h>
#include <unistd.h>
#include <string.h>


typedef struct {
	int width ;	
	int height ;	
	int max ;	//itensite max
	char type[2] ;	//P5,P6	
    	char *pixels ;	//pixmap
} Image ;

/* Charge une image à partir d'un fichier ppm */
char* load_image(char *file_path, Image* image);
/* Sauvgarde la composante rouge d'une image dans un fichier pgm*/
void save_red_component(char *file_path, const Image* image) ;

/* Lit un fichier sur un flux d'entrée */
void read_image(FILE *file, Image* image) ;

/* Ecris un fichier sur un flux */
void write_image(FILE *file, Image *image) ;
#endif
