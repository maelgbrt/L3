#include<stdio.h>
#include"ppm.h"

int main(void){
	Image img;
	char* file=load_image("superman.ppm", &img) ;

	//TEST1 afficher les propriétés de l'image 
	printf("Type:%s Width:%d Height:%d Intensity:%d @:%p\n",img.type,img.width, img.height, img.max, img.pixels) ;
	

	//TEST2 modifier l'image
		//for (int i = 0; i< (img.width * img.height) ; i++){
		//	img.pixels[3*i] = 255;
	//}
	
	

	


	//TEST3 charger la composante rouge dans une image PGM
	save_red_component("superman_R.pgm", &img) ;

	//TEST4 test la creation des composante par des processus fils 
	
	 
	return (0) ; 
}
