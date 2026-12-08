#include"ppm.h"

char* pixels_start(char*file){
        char* start=file;
        int lr=0;
        while(lr<3 && *start!='\0'){
                if(*start=='\n')
                        lr++ ;
                start++ ;
        }

        return (*start == '\0') ? NULL : start ;
}



/* 
 * _ Ouvre le fichier identifié par file_path
 * _ Map l'image en mémoire
 * _ Retourne un pointeur sur l'image en mémoire 
 */
char* load_image(char *file_path, Image* image) {

    int fd = open(file_path, O_RDWR);
    if (fd == -1 ){
        printf("Error lors de la lecture fichier");
        exit(EXIT_FAILURE);
    }
    //1- TODO ouvrir le fichier


    //2- TODO uiliser fstat pour recuperer la taille du fichier
    struct stat sb;
    if(fstat(fd,&sb) == -1){
        printf("Error lors de la lecture de la taille");
        close(fd);
        exit(EXIT_FAILURE);
   }
   off_t file_size = sb.st_size;



    //3- TODO mmap 
    char* file = mmap(NULL,file_size,PROT_READ | PROT_WRITE,MAP_SHARED,fd,0);
    if (file == MAP_FAILED){
        printf("Error lors de la mmap");
        exit(EXIT_FAILURE);        
    }
 

    //4- debut des pixels
    char* pixels=pixels_start(file) ;

    if(!pixels){
        printf("Erreur: impossible de trouver le début de la pixmap\n") ;
        close(fd);
        exit(EXIT_FAILURE);
    }

    image->pixels=pixels ;
    
    //5- attributs de l'image
    sscanf(file,"%s\n%d %d\n%d",image->type,&image->width,&image->height,&image->max) ;    
    
    //6- fermeture du fichier 
    close(fd);

    return file;
}



/*
 * Ecris la composante rouge dans un fichier au format PGM
 */
void save_red_component(char *file_path, const Image* image) {
    //1- TODO ouvrir un flux de lecture sur le fichier
  FILE *output_file = fopen(file_path, "wb");
  if (output_file == NULL){
    printf("Error lors du fopen");
    exit(EXIT_FAILURE);
  }

    //2- lecture des propritété de l'image  
   fprintf(output_file, "P5\n%d %d\n%d\n", image->width, image->height, image->max);




    //3- TODO Itérer sur les pixels  et écrire seulement la composante rouge dans le fichier
   int total_pixels = image->width * image->height;
    for (int i = 0; i < total_pixels; i++) {
        fputc(image->pixels[3 * i], output_file);
    }

    // Fermer le fichier de sortie
    fclose(output_file);
}




/* lit une image ppm sur le flux en paramtetre */
void read_image(FILE *file, Image* image) {
	//1- lit l'en-tete du fichier 
	fscanf(file, "%s\n%d %d\n%d", image->type, &image->width, &image->height, &image->max);
    	fgetc(file); 
    
	//2- TODO allouer l'espace memoire pour les pixels

	//3- TODO copie les pixels du flux en memoire 
}

/* ecris une image ppm sur un flux */
void write_image(FILE *file, Image *image) {
	//1- ecris l'en-tete 
    	fprintf(file, "%s\n%d %d\n%d\n", image->type, image->width, image->height, image->max);
    	
	//2- TODO ecris les pixels dans le flux 
}

