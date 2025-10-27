import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import * as CANNON from 'cannon';
import { TextureLoader } from 'three/src/loaders/TextureLoader.js'
//texture loader--------------------------------------------
const textureLoader = new TextureLoader();

//scene---------------------------------------------------------------------------------------------
let scene = new THREE.Scene();
const backgroundTexture = textureLoader.load('assets/textures/sky.jpg');
scene.background = backgroundTexture;


//camera---------------------------------------------------
let camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.x = -95;//10
camera.position.z = -95;
camera.position.y = 40;//5

//timer--------------------------------------------------------------------------------------------------------------------------
let timerInterval;
let startTime;
let elapsedTime = 0;

// timer element
const timerElement = document.querySelector("div#timer");

function formatTime(milliseconds) {
    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    const millis = Math.floor(milliseconds % 1000);

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(millis).padStart(3, '0')}`;
}

function startTimer() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        timerElement.textContent = formatTime(elapsedTime);
    }, 10); 
}

function stopTimer() {
    clearInterval(timerInterval);
}

function resetTimer() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    timerElement.textContent = formatTime(elapsedTime);
}

timerElement.textContent = formatTime(elapsedTime);
//render------------------------------------------------------------------------------------
let renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

//menu button--------------------------------------------------------------------------
let startGame = false;

let startButton = document.querySelector("button#startButton");
let menuDiv = document.querySelector("div#menu");
//console.log(startButton);
startButton.addEventListener('click', ()=>{
    startTimer();
    menuDiv.style.display = "none";
    startGame = true;
})

//grid---------------------------------------------------------------------------------------
let grid = new THREE.GridHelper(200, 50);
// scene.add(grid);


//controlsy kamery--------------------------------------------------------------
let controls = new OrbitControls(camera, renderer.domElement);

controls.enablePan = false;


//licznik spadniec----------------------------------------------------------------------------
let fallsCount = 0


//box---------------------------------------
let boxGeo = new THREE.BoxGeometry(1, 1, 1);
let boxMat = new THREE.MeshBasicMaterial({ color: 0xff0000 });
let boxMesh = new THREE.Mesh(boxGeo, boxMat);
scene.add(boxMesh);


//swiatla---------------------------------------------------------------------------------
const ambientLight = new THREE.AmbientLight(0xffffff, 0.15);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffcc66, 0.5);
directionalLight.position.set(10, 100, 10);
scene.add(directionalLight);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;

const pointLight = new THREE.PointLight(0xeeeeee, 0.3, 50);
pointLight.position.set(0, 10, 0);
scene.add(pointLight);
pointLight.castShadow = true;

scene.fog = new THREE.FogExp2(0xcccccc, 0.002);




//platformy---------------------------------------------------------------------------------
let platforms = [];
function newPlatformDefault(x, y, z, a, b, c, textureTop, textureSides, topX, topY, sideX, sideY){
    
    let textureTop1 = textureLoader.load("assets/textures/"+textureTop+".png");
    let textureSides1 = textureLoader.load("assets/textures/"+textureSides+".png");
    textureTop1.wrapS = THREE.RepeatWrapping;
    textureTop1.wrapT = THREE.RepeatWrapping;
    
    textureTop1.repeat.set(topX, topY); 

    textureSides1.wrapS = THREE.RepeatWrapping;
    textureSides1.wrapT = THREE.RepeatWrapping;
    textureSides1.repeat.set(sideX, sideY); 
    const materials = [
        new THREE.MeshStandardMaterial({ map: textureSides1 }), 
        new THREE.MeshStandardMaterial({ map: textureSides1 }), 
        new THREE.MeshStandardMaterial({ map: textureSides1 }), 
        new THREE.MeshStandardMaterial({ map: textureSides1 }), 
        new THREE.MeshStandardMaterial({ map: textureSides1 }), 
        new THREE.MeshStandardMaterial({ map: textureSides1 })  
    ];
    materials[2] = new THREE.MeshStandardMaterial({ map: textureTop1 });

    let platformGeo = new THREE.BoxGeometry(a, b, c);
    let platformMesh = new THREE.Mesh(platformGeo, materials);
    platformMesh.position.set(x, y, z);
    scene.add(platformMesh);

    let platformBody = new CANNON.Body({
        mass: 0, 
        position: new CANNON.Vec3(x, y, z), 
        shape: new CANNON.Box(new CANNON.Vec3(a/2, b/2, c/2)), 
    });
    world.addBody(platformBody);

   

    platforms.push({mesh:platformMesh, body:platformBody});
}

function newPlatformMoving(x, y, z, a, b, c, direction, start, end, xORyORz, speed, textureTop, textureSides, topX, topY, sideX, sideY) {
    let textureTop1 = textureLoader.load("assets/textures/"+textureTop+".png");
    let textureSides1 = textureLoader.load("assets/textures/"+textureSides+".png");
    console.log(textureTop1);
    textureTop1.wrapS = THREE.RepeatWrapping; 
    textureTop1.wrapT = THREE.RepeatWrapping; 
    
    textureTop1.repeat.set(topX, topY); 

    textureSides1.wrapS = THREE.RepeatWrapping;
    textureSides1.wrapT = THREE.RepeatWrapping;
    textureSides1.repeat.set(sideX, sideY); 
    const materials = [
        new THREE.MeshStandardMaterial({ map: textureSides1 }), 
        new THREE.MeshStandardMaterial({ map: textureSides1 }), 
        new THREE.MeshStandardMaterial({ map: textureSides1 }),
        new THREE.MeshStandardMaterial({ map: textureSides1 }), 
        new THREE.MeshStandardMaterial({ map: textureSides1 }), 
        new THREE.MeshStandardMaterial({ map: textureSides1 })  
    ];
    //console.log(materials);
    materials[2] = new THREE.MeshStandardMaterial({ map: textureTop1 });

    let platformGeo = new THREE.BoxGeometry(a, b, c);
    let platformMesh = new THREE.Mesh(platformGeo, materials);
    //console.log(platformMesh);
    platformMesh.position.set(x, y, z);
    scene.add(platformMesh);
    
    let platformBody = new CANNON.Body({
        mass: 0,
        position: new CANNON.Vec3(x, y, z),
        shape: new CANNON.Box(new CANNON.Vec3(a / 2, b / 2, c / 2)),
    });
    world.addBody(platformBody);

    

    const platformObj = { mesh: platformMesh, body: platformBody, move: movePlatform };
    platforms.push(platformObj);

    let movingForward = direction === "toLeft";
    const epsilon = 0.1;

    function movePlatform() {
        let position = platformBody.position;

        if (direction === "toLeft" || direction === "toRight") {
            if (movingForward) {
                if(xORyORz === "x"){
                    position.x += speed;
                    if (position.x >= end - epsilon) {
                        movingForward = false;
                    }
                }else if(xORyORz === "y"){
                    position.y += speed;
                    if (position.y >= end - epsilon) {
                        movingForward = false;
                    }
                }else if(xORyORz === "z"){
                    position.z += speed;
                    if (position.z >= end - epsilon) {
                        movingForward = false;
                    }
                }
                
            } else {
                if(xORyORz === "x"){
                    position.x -= speed;
                    if (position.x <= start + epsilon) {
                        movingForward = true;
                    }
                }else if(xORyORz === "y"){
                    position.y -= speed;
                    if (position.y <= start + epsilon) {
                        movingForward = true;
                    }
                }else if(xORyORz === "z"){
                    position.z -= speed;
                    if (position.z <= start + epsilon) {
                        movingForward = true;
                    }
                }
            }

        }
    }
}

function newPlatformFake(x, y, z, a, b, c, textureTop, textureSides, topX, topY, sideX, sideY){
    let textureTop1 = textureLoader.load("assets/textures/"+textureTop+".png");
    let textureSides1 = textureLoader.load("assets/textures/"+textureSides+".png");
    textureTop1.wrapS = THREE.RepeatWrapping;
    textureTop1.wrapT = THREE.RepeatWrapping;
    
    textureTop1.repeat.set(topX, topY); 

    textureSides1.wrapS = THREE.RepeatWrapping;
    textureSides1.wrapT = THREE.RepeatWrapping;
    textureSides1.repeat.set(sideX, sideY); 
    const materials = [
        new THREE.MeshStandardMaterial({ map: textureSides1 }), 
        new THREE.MeshStandardMaterial({ map: textureSides1 }), 
        new THREE.MeshStandardMaterial({ map: textureSides1 }), 
        new THREE.MeshStandardMaterial({ map: textureSides1 }),
        new THREE.MeshStandardMaterial({ map: textureSides1 }),
        new THREE.MeshStandardMaterial({ map: textureSides1 })  
    ];
    materials[2] = new THREE.MeshStandardMaterial({ map: textureTop1 });

    let platformGeo = new THREE.BoxGeometry(a, b, c);
    let platformMesh = new THREE.Mesh(platformGeo, materials);
    platformMesh.position.set(x, y, z);
    scene.add(platformMesh);

    

    platforms.push({mesh:platformMesh});
}


//strzalka-----------------------------------------------------------------------------------------------
const dir = new THREE.Vector3( 2, 0, 0 );
dir.normalize();
const origin = new THREE.Vector3( 0, 0, 0 );
const length = 2;
const hex = 0xffff00;
const arrowHelper = new THREE.ArrowHelper( dir, origin, length, hex );
arrowHelper.scale.set(3, 1, 10)

// podloga ---------------------------------------------------------------
let floorGeo = new THREE.PlaneGeometry(100, 100);
let floorMat = new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide, opacity: 0 });
let floorMesh = new THREE.Mesh(floorGeo, floorMat);
floorMesh.rotation.x = -Math.PI / 2;
floorMesh.position.y = -7;
 
scene.add(floorMesh);


// fizyka swiata ---------------------------------------------------------------------------------------------------
let world = new CANNON.World();
world.gravity.set(0, -14.82, 0); 


// fizyka boxa -------------------------------------------------------------------------------
let boxBody = new CANNON.Body({
    mass: 30, 
    position: new CANNON.Vec3(-95, 20, -95), //-95 50 -95
    shape: new CANNON.Box(new CANNON.Vec3(0.5, 0.5, 0.5)), 
});
world.addBody(boxBody);


// fizyka podlogi -----------------------------------------------------------------------
let floorBody = new CANNON.Body({
    mass: 0, 
    shape: new CANNON.Plane(), 
});
floorBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0); 
floorBody.position.y = -7;
world.addBody(floorBody);

let fallsCooldown = false;
let canJump = false;
document.querySelector("#fallsCountDiv").textContent = "Proby: "+fallsCount;




const bar = document.querySelector("div#bar");
let jumpPower = {
    _value: 1,
    get value(){
        return this._value
    },
    set value(newValue){
        console.log(newValue);//akcja
        bar.style.marginTop = (-newValue-1)*12.5+24.5+"px"

        this._value = newValue;
    }
};

let fallPosition = new CANNON.Vec3(-95, 20, -95);
// user controls i obracanie strzalki-----------------------------------------------------------------
let angle = 0
let targetAngle = 0;
const cameraDistance = 10;  
const cameraHeight = 5;

let jumpDirectionCos = 1;//x
let jumpDirectionSin = 0;//z
const rotationSpeed = 0.05;
window.addEventListener('keydown', (e) => {
    if(startGame){
        if (e.key === 'w' && canJump && jumpPower.value < 20) {
            jumpPower.value++;
    
            const arrowPosition = new THREE.Vector3(
                arrowHelper.position.x,
                arrowHelper.position.y,
                arrowHelper.position.z
            );    
            camera.lookAt(arrowPosition);
        }else if(e.key === 'a' && canJump){
            targetAngle-= Math.PI / 16;
            jumpDirectionCos = Math.cos(targetAngle);
            jumpDirectionSin = Math.sin(targetAngle);
            const newDirection = new THREE.Vector3(jumpDirectionCos, 0, jumpDirectionSin);
            arrowHelper.setDirection(newDirection);
        }else if(e.key === 'd' && canJump){
            targetAngle+= Math.PI / 16;
            jumpDirectionCos = Math.cos(targetAngle);
            jumpDirectionSin = Math.sin(targetAngle);
            const newDirection = new THREE.Vector3(jumpDirectionCos, 0, jumpDirectionSin);
            arrowHelper.setDirection(newDirection);
        }else if(e.key === 'r'){
            resetTimer();
            fallPosition = new CANNON.Vec3(-95, 20, -95);
            fallsCount = 0;
            boxBody.velocity.set(0, 0, 0);
            boxBody.position.copy(fallPosition);
            document.querySelector("#fallsCountDiv").textContent = "Proby: "+fallsCount;
            startTimer();
        }
    }
    
});

window.addEventListener('keyup', (e) => {
    if (startGame){
        if (e.key === 'w' && canJump) { 
            boxBody.velocity.set(
                jumpDirectionCos * jumpPower.value,
                3,
                jumpDirectionSin * jumpPower.value
            );
            canJump = false;
            jumpPower.value = 1;
            scene.remove(arrowHelper);
        }
    }
    
});
newPlatformDefault(-95, 2, -95, 10, 30, 10, 'floor1', 'wall2', 2, 2, 3, 6); // start
newPlatformDefault(-80, 2, -90, 10, 30, 10, 'floor3', 'wall1', 1, 1, 3, 6);
newPlatformDefault(-65, 2, -82, 10, 30, 15, 'floor2', 'wall3', 1, 2, 1, 4);
newPlatformDefault(-44, 2, -82, 16, 30, 5, 'floor4', 'wall2', 3, 1, 1, 4);
newPlatformDefault(-28, 2, -65, 10, 33, 20, 'floor1', 'wall3', 1, 3, 2, 3);

newPlatformDefault(-20, 2, -43, 10, 33, 13, 'floor1', 'wall1', 1, 3, 3, 4);
newPlatformFake(-36, 2, -43, 10, 33, 13, 'floor2', 'wall2', 1, 3, 3, 4);

newPlatformDefault(-28, 2, -27, 13, 33, 7, 'floor4', 'wall3', 4, 2, 3, 5);
newPlatformDefault(-46, 2, -25, 11, 33, 11, 'floor1', 'wall1', 8, 4, 3, 5);
newPlatformDefault(-42, 20, -29, 11, 5, 5, 'floor2', 'wall1', 8, 4, 5, 3); // obrocona 9 sciana
newPlatformDefault(-60, 2, -25, 11, 33, 11, 'floor3', 'wall3', 1, 1, 1, 3);
newPlatformMoving(-83, 2, -23, 10, 33, 8, "toRight", -83, -73, "x", 0.03, 'floor3', 'floor2', 1, 1, 1, 3);

newPlatformDefault(-93, 2, -20, 8, 33, 8, 'checkpoint', 'wall2', 1, 1, 1, 3); // checkpoint

newPlatformDefault(-91, 2, -10, 5, 35, 8, 'floor1', 'wall3', 1, 1, 1, 3);
newPlatformDefault(-85, 2, 1, 9, 35, 8, 'floor2', 'wall1', 1, 1, 1, 3);
newPlatformDefault(-73, 19, 1, 7, 2, 7, 'floor3', 'wall2', 1, 1, 1, 0.5); // obrocona 15
newPlatformDefault(-62, 2, 2, 10, 35, 7, 'floor4', 'wall3', 1, 1, 1, 3);
newPlatformDefault(-53, 2, 2, 4, 35, 13, 'floor1', 'wall1', 1, 3, 2, 3);
newPlatformDefault(-40, 2, 2, 12, 35, 7, 'floor2', 'wall2', 3, 1, 2, 3);
newPlatformDefault(-30, 2, 10, 6, 37, 6, 'floor3', 'wall1', 1, 1, 1, 3); // obrocona 19
newPlatformDefault(-25, 2, 20, 6, 37, 10, 'floor4', 'wall3', 3, 2, 2, 6);
newPlatformFake(-33, 2, 20, 6, 37, 10, 'floor1', 'wall2', 3, 2, 2, 6);

newPlatformDefault(-30, 2, 34, 8, 39, 8, 'checkpoint', 'wall1', 1, 1, 1, 3); // checkpoint

newPlatformMoving(-30, 2, 45, 7, 39, 8, "toRight", 45, 93, "z", 0.05, 'floor3', 'floor2', 1, 1, 1, 3);
newPlatformDefault(-20, 2, 93, 10, 39, 10, 'floor3', 'wall2', 1, 1, 1, 3);
newPlatformDefault(-5, 18, 93, 12, 2, 8, 'floor4', 'wall3', 1, 1, 2, 0.5); // obrocona 25
newPlatformDefault(9, 2, 93, 9, 39, 8, 'floor1', 'wall2', 1, 1, 1, 3);
newPlatformDefault(16, 30, 93, 18, 3, 3, 'wiatrak', 'wiatrak', 4, 1, 4, 1); // obrocona 27 wiatrak
newPlatformDefault(23, 2, 93, 9, 39, 8, 'floor3', 'wall3', 1, 1, 1, 3);
newPlatformDefault(34, 2, 93, 4, 40, 10, 'floor4', 'wall1', 1, 3, 1, 4);
newPlatformDefault(40, 2, 93, 4, 41, 10, 'floor1', 'wall2', 1, 3, 1, 5);
newPlatformDefault(48, 2, 93, 4, 42, 10, 'floor2', 'wall3', 1, 3, 1, 4);
newPlatformDefault(57, 2, 93, 4, 43, 10, 'floor3', 'wall1', 1, 3, 1, 4);
newPlatformDefault(68, 2, 93, 7, 44, 7, 'floor4', 'wall2', 1, 1, 1, 4);
newPlatformDefault(66, 26, 91, 8, 5, 5, 'floor1', 'wall3', 1, 1, 2, 1); // obrocona 34 sciana
newPlatformDefault(78, 2, 85, 7, 44, 7, 'floor2', 'wall1', 1, 1, 1, 4);
newPlatformMoving(78, 2, 30, 7, 44, 9, "toRight", 30, 70, "z", 0.07, 'floor3', 'floor2', 1, 1, 1, 3);
newPlatformDefault(78, 20, 19, 7, 2, 13, 'floor3', 'wall2', 1, 1, 1, 0.5); // obrocona 37
newPlatformDefault(79, 2, 3, 6, 45, 6, 'floor4', 'wall3', 1, 1, 1, 4);
newPlatformDefault(70, 2, 2, 6, 46, 6, 'floor1', 'wall2', 1, 1, 1, 5);
newPlatformDefault(63, 2, 9, 6, 46, 6, 'floor2', 'wall1', 1, 1, 1, 4);
newPlatformDefault(61, 27, 7, 8, 4, 4, 'floor3', 'wall3', 2, 1, 2, 1); // obrocona 41 sciana
newPlatformDefault(53, 2, 11, 5, 46, 5, 'floor4', 'wall1', 1, 1, 1, 4);
newPlatformMoving(53, 2, 20, 6, 46, 7, "toRight", 20, 45, "z", 0.07, 'floor3', 'floor2', 1, 1, 1, 3);
newPlatformDefault(53, 2, 55, 4, 47, 4, 'checkpoint', 'wall2', 1, 1, 1, 4); // win


// 30 to maksymalnie kiedy jest playable
let angleInDegrees = -90; 
let angleInRadians = THREE.MathUtils.degToRad(angleInDegrees); 
platforms[9].body.quaternion.setFromEuler(0, 0, angleInRadians);
platforms[9].mesh.rotation.z = angleInRadians;

angleInDegrees = 26; 
angleInRadians = THREE.MathUtils.degToRad(angleInDegrees); 
platforms[15].body.quaternion.setFromEuler(0, 0, angleInRadians);
platforms[15].mesh.rotation.z = angleInRadians;

platforms[19].body.quaternion.setFromEuler(0, angleInRadians, 0);
platforms[19].mesh.rotation.y = angleInRadians;

angleInDegrees = -35; 
angleInRadians = THREE.MathUtils.degToRad(angleInDegrees); 
platforms[25].body.quaternion.setFromEuler(0, angleInRadians, 0);
platforms[25].mesh.rotation.x = angleInRadians;

angleInDegrees = 90; 
angleInRadians = THREE.MathUtils.degToRad(angleInDegrees); 
platforms[27].body.quaternion.setFromEuler(0, 0, angleInRadians);
platforms[27].mesh.rotation.z = angleInRadians;
platforms[34].body.quaternion.setFromEuler(0, 0, -angleInRadians);
platforms[34].mesh.rotation.z = -angleInRadians;

angleInDegrees = 27; 
angleInRadians = THREE.MathUtils.degToRad(angleInDegrees); 
platforms[37].body.quaternion.setFromEuler(0, angleInRadians, 0);
platforms[37].mesh.rotation.x = angleInRadians;

angleInDegrees = 90; 
angleInRadians = THREE.MathUtils.degToRad(angleInDegrees); 
platforms[41].body.quaternion.setFromEuler(0, 0, angleInRadians);
platforms[41].mesh.rotation.z = angleInRadians;

//newPlatformMoving(-13, 2, 10, 10, 1, 5, "toLeft", -5, 5, "z", 0.02);

// kolizje----------------------------------------------------------------------------------------------

boxBody.addEventListener('collide', (event) => {
    if (!event.body) return; 

    console.log(event.body);
    console.log(platforms[12].body);

    if (platforms.some(platform => event.body === platform.body)) {
        canJump = true;
        scene.add(arrowHelper);
        arrowHelper.position.y = boxBody.position.y + 0.5;
        arrowHelper.position.z = boxBody.position.z;
        arrowHelper.position.x = boxBody.position.x;
    }else if(event.body === platforms[12].body){
        console.log("checkpoint");
        fallPosition = new CANNON.Vec3(-93, 26, -20);
    } else if(event.body === platforms[22].body) {
        console.log("checkpoint");
        fallPosition = new CANNON.Vec3(-30, 35, 34);
    }else if(event.body === platforms[44].body) {
        console.log("win");
        setTimeout(()=>{
            document.querySelector("div#endScreen").style.display = "flex";
            startGame = false;
            document.querySelector("h3#endScreenResults").textContent = "Twoja liczba prób: "+fallsCount+"<br>Twoj czas: "+formatTime(elapsedTime);
            setTimeout(()=>{
                window.location.reload();
            }, 5000);
        }, 2000)
        
    } else if(event.body === floorBody){
        if (!fallsCooldown) {
            fallsCooldown = true;
            fallsCount++;
            document.querySelector("#fallsCountDiv").textContent = "Proby: " + fallsCount;

            setTimeout(() => {
                fallsCooldown = false;
            }, 100);
        }
        boxBody.velocity.set(0, 0, 0);
        
        boxBody.position.copy(fallPosition);
    }else{
        scene.remove(arrowHelper);
    }
});


//animate------------------------------------------------------------------------------------------
function animate() {
    requestAnimationFrame(animate);

    world.step(1 / 60); 
    
    boxMesh.position.copy(boxBody.position);
    boxMesh.quaternion.copy(boxBody.quaternion);

    platforms.forEach(platform => {
        if (platform.move) platform.move();
        if(platform.body) platform.mesh.position.copy(platform.body.position);
        
    });
    //wiatrak robi zium-----------------------------------------------------------------------------------------
    platforms[27].body.position.copy(platforms[27].mesh.position);
    platforms[27].mesh.rotation.x += 0.05;
    angle = THREE.MathUtils.lerp(angle, targetAngle, rotationSpeed);
    
    const offset = new THREE.Vector3(
        cameraDistance * Math.cos(angle) * (-1), 
        cameraHeight,                     
        cameraDistance * Math.sin(angle) * (-1)
    );

    camera.position.copy(boxBody.position).add(offset);
    controls.target.copy(boxBody.position);
    controls.update();

    renderer.render(scene, camera);
}
animate();