## Funkcja *newPlatformMoving* 
sluzy do tworzenia nowej poruszajacej sie platformy, jest to funkcja ktora zawiera calosc funkcji *newDefaultPlatform* z rozszerzeniem o poruszanie sie w wyznaczonym kierunku 
funkcja przyjmuje nastepujace parametry:
- x, y, z - odpowiadaja za wyznaczenie pierwszego punktu wymiarow platformy
- a, b, c - odpowiadaja za wyznaczenie drugiego punktu wymiarow platformy
- direction - moze przyjmowac jedynie wartosci "toLeft" i "toRight" odpowiadajace kierunkom platformy
- start, end, xORyORz - punkt startowy i koncowy odpowiadajacy sie za przemieszczanie, xORyORz moze przyjmowac wartosci reprezentujace poszczegolne osie X, Y i Z
- textureTop, textureSides - tekstura gorna platformy oraz tekstura dla scian pobocznych platformy
- topX, topY - rozmiar tesktury , jaki ma byc na gorze platformy
- sideX, sideY - rozmiar tesktury , jaki ma byc na scianach pobocznych platformy
## najczesciej zadawane pytanie
**jak poruszac swobodnie kamera bez narzutu ze strony sterowania**
wystarczy ustawic **controls.enablePan** na wartosc *false* oraz zakomentowac te 3 linie na koncu **main.js**:  
`# camera.position.copy(boxBody.position).add(offset)`  
`# controls.target.copy(boxBody.position);`  
`# controls.update();`