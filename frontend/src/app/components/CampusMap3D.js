"use client";

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

export default function CampusMap3D() {
  const canvasRef = useRef(null);
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchError, setSearchError] = useState(null);
  const [allRooms, setAllRooms] = useState([]);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [shareLink, setShareLink] = useState('');
  
  // Store room map for search functionality
  const [roomMap, setRoomMap] = useState({});
  
  // Main useEffect for Three.js setup
  useEffect(() => {
    if (!canvasRef.current) return;
    
    // Setup Three.js
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xeaeaea);
    
    // Check if there's a shared location to place the pin
    const sharedLocation = canvasRef.current.__sharedLocation;
    
    // --- Enhanced Lighting --- 
    // Ambient light (provides general illumination)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4); // Reduced intensity
    scene.add(ambientLight);

    // Hemisphere light (sky color, ground color, intensity)
    const hemisphereLight = new THREE.HemisphereLight(0xeeeeff, 0x777788, 0.6);
    scene.add(hemisphereLight);
    
    // Directional light (simulates sunlight)
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8); // Adjusted intensity
    directionalLight.position.set(10, 15, 10); // Adjusted position
    directionalLight.castShadow = true;
    // Configure shadow properties for better quality
    directionalLight.shadow.mapSize.width = 1024; 
    directionalLight.shadow.mapSize.height = 1024;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 50; 
    scene.add(directionalLight);
    // --- End Enhanced Lighting ---
    
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000); // We'll update aspect ratio later
    
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current,
      antialias: true
    });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Softer shadows
    renderer.outputColorSpace = THREE.SRGBColorSpace; // Correct color output
    renderer.toneMapping = THREE.ACESFilmicToneMapping; // Improved tone mapping
    renderer.toneMappingExposure = 1.0;
    
    // Resize canvas to fit container
    const container = canvasRef.current.parentElement;
    const width = container.clientWidth;
    const height = container.clientHeight;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    // Add orbit controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2; // Restrict to not go below ground level

    // Setup raycaster for interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const clickableObjects = [];
    const roomObjectsList = [];
    const buildingObjectsList = [];

    // Room mapping for search feature
    const roomDictionary = {};
    const roomsList = [];

    // Create a ground plane
    const groundGeometry = new THREE.PlaneGeometry(150, 150);
    const groundMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x4dbd4d, // Brighter, more vibrant green
      roughness: 0.7,
      metalness: 0.1,
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.5;
    ground.receiveShadow = true;
    ground.userData = { type: 'ground' }; // Mark as ground for click detection
    scene.add(ground);
    
    // Add ground to clickable objects so we can detect clicks on it
    clickableObjects.push(ground);

    // Building configuration
    const buildings = [
      { name: 'A', fullName: 'Administration', color: 0xffffff, info: 'Main administrative offices' },
      { name: 'B', fullName: 'Library', color: 0xffffff, info: 'University library and study center' },
      { name: 'C', fullName: 'Science', color: 0xffffff, info: 'Science and laboratory facilities' },
      { name: 'D', fullName: 'Arts', color: 0xffffff, info: 'Arts and humanities center' },
      { name: 'E', fullName: 'Engineering', color: 0xffffff, info: 'Engineering laboratories and classrooms' },
      { name: 'F', fullName: 'Student Center', color: 0xffffff, info: 'Student services and activities' }
    ];
    const buildingSpacing = 25;
    const buildingPositions = [];
    const buildingObjects = {};
    const roomObjects = {};
    
    // Custom building shapes and positions based on the bird's eye view image
    const buildingLayouts = [
      { // Building A (bottom-left)
        position: { x: -25, y: 0, z: 15 },
        width: 14,
        depth: 8,
        rooms: [
          { pos: { x: -3, z: 0 }, size: { x: 6, z: 6 }, number: '101', name: 'Reception' },
          { pos: { x: 3, z: 0 }, size: { x: 6, z: 6 }, number: '102', name: 'Admin Office' }
        ]
      },
      { // Building B (top-left)
        position: { x: -25, y: 0, z: -15 },
        width: 14, 
        depth: 8,
        rooms: [
          { pos: { x: -3, z: 0 }, size: { x: 6, z: 6 }, number: '201', name: 'Main Reading' },
          { pos: { x: 3, z: 0 }, size: { x: 6, z: 6 }, number: '202', name: 'Research' }
        ]
      },
      { // Building C (bottom-middle)
        position: { x: 0, y: 0, z: 15 },
        width: 14,
        depth: 8,
        rooms: [
          { pos: { x: -3, z: 0 }, size: { x: 6, z: 6 }, number: '301', name: 'Physics Lab' },
          { pos: { x: 3, z: 0 }, size: { x: 6, z: 6 }, number: '302', name: 'Chemistry Lab' }
        ]
      },
      { // Building D (top-middle) - T-shaped
        position: { x: 0, y: 0, z: -15 },
        width: 14,
        depth: 8,
        isCustomShape: true,
        rooms: [
          { pos: { x: -3, z: -2 }, size: { x: 6, z: 4 }, number: '401', name: 'Gallery' },
          { pos: { x: 3, z: -2 }, size: { x: 6, z: 4 }, number: '402', name: 'Studio' },
          { pos: { x: 0, z: 2 }, size: { x: 8, z: 4 }, number: '403', name: 'Theater' }
        ]
      },
      { // Building E (bottom-right)
        position: { x: 25, y: 0, z: 15 },
        width: 14,
        depth: 8,
        rooms: [
          { pos: { x: -3, z: 0 }, size: { x: 6, z: 6 }, number: '501', name: 'Computer Lab' },
          { pos: { x: 3, z: 0 }, size: { x: 6, z: 6 }, number: '502', name: 'Electronics Lab' }
        ]
      },
      { // Building F (top-right)
        position: { x: 25, y: 0, z: -15 },
        width: 14,
        depth: 8,
        rooms: [
          { pos: { x: -3, z: 0 }, size: { x: 6, z: 6 }, number: '601', name: 'Cafeteria' },
          { pos: { x: 3, z: 0 }, size: { x: 6, z: 6 }, number: '602', name: 'Study Area' }
        ]
      }
    ];

    // Create buildings based on custom layouts
    buildings.forEach((building, i) => {
      const layout = buildingLayouts[i];
      buildingPositions.push({ x: layout.position.x, z: layout.position.z });

      const buildingHeight = 3; // Lower height for single floor buildings
      const buildingGroup = new THREE.Group();
      buildingGroup.userData = {
        type: 'building',
        name: building.name,
        fullName: building.fullName,
        info: building.info
      };
      
      // Create the main building structure 
      let buildingMesh;
      
      if (building.name === 'D' && layout.isCustomShape) {
        // Create T-shaped building for Building D
        const baseGeometry = new THREE.BoxGeometry(layout.width, buildingHeight, layout.depth);
        const topGeometry = new THREE.BoxGeometry(layout.width/2, buildingHeight, layout.depth);
        
        const baseMaterial = new THREE.MeshStandardMaterial({
          color: building.color,
          roughness: 0.8,
          metalness: 0.2,
          transparent: true,
          opacity: 1.0,
          map: createBrickTexture(building.color) // Add brick texture
        });
        
        const topMaterial = new THREE.MeshStandardMaterial({
          color: building.color,
          roughness: 0.8,
          metalness: 0.2,
          transparent: true,
          opacity: 1.0,
          map: createBrickTexture(building.color) // Add brick texture
        });
        
        const baseMesh = new THREE.Mesh(baseGeometry, baseMaterial);
        const topMesh = new THREE.Mesh(topGeometry, topMaterial);
        
        // Position the parts
        baseMesh.position.set(0, 0, 0);
        topMesh.position.set(0, 0, -layout.depth/2 - layout.depth/4);
        
        // Group these meshes
        buildingGroup.add(baseMesh);
        buildingGroup.add(topMesh);
        
        // We'll use the base mesh as our reference for interactions
        buildingMesh = baseMesh;
        buildingMesh.userData = {
          type: 'building',
          name: building.name,
          fullName: building.fullName,
          info: building.info
        };
        
        // Also add the other part to clickable objects
        topMesh.userData = {
          type: 'building',
          name: building.name,
          fullName: building.fullName,
          info: building.info
        };
        clickableObjects.push(topMesh);
        buildingObjectsList.push(topMesh);
      } else {
        // Create standard rectangular building
        const buildingGeometry = new THREE.BoxGeometry(layout.width, buildingHeight, layout.depth);
        
        const buildingMaterial = new THREE.MeshStandardMaterial({
          color: building.color,
          roughness: 0.8,
          metalness: 0.2,
          transparent: true,
          opacity: 1.0,
          map: createBrickTexture(building.color) // Add brick texture
        });
        buildingMesh = new THREE.Mesh(buildingGeometry, buildingMaterial);
        buildingMesh.userData = {
          type: 'building',
          name: building.name,
          fullName: building.fullName,
          info: building.info
        };
        buildingGroup.add(buildingMesh);
      }
      
      buildingMesh.castShadow = true;
      buildingMesh.receiveShadow = true;
      
      buildingGroup.position.set(layout.position.x, buildingHeight/2 - 0.5, layout.position.z);
      scene.add(buildingGroup);
      
      // Store reference to the building
      buildingObjects[building.name] = buildingGroup;
      clickableObjects.push(buildingMesh);
      buildingObjectsList.push(buildingMesh);
      
      // Room info for each building
      const roomInfoArray = {
        'A': [
          { number: '101', name: 'Reception', info: 'Welcome and information desk' },
          { number: '102', name: 'Admin Office', info: 'Administrative staff offices' }
        ],
        'B': [
          { number: '201', name: 'Main Reading', info: 'General reading and study area' },
          { number: '202', name: 'Research', info: 'Research materials and journals' }
        ],
        'C': [
          { number: '301', name: 'Physics Lab', info: 'Physics experiments and equipment' },
          { number: '302', name: 'Chemistry Lab', info: 'Chemical laboratory' }
        ],
        'D': [
          { number: '401', name: 'Gallery', info: 'Art exhibition space' },
          { number: '402', name: 'Studio', info: 'Creative art studio' },
          { number: '403', name: 'Theater', info: 'Small performance theater' }
        ],
        'E': [
          { number: '501', name: 'Computer Lab', info: 'Computer science facilities' },
          { number: '502', name: 'Electronics Lab', info: 'Electronics workshop' }
        ],
        'F': [
          { number: '601', name: 'Cafeteria', info: 'Student dining area' },
          { number: '602', name: 'Study Area', info: 'Quiet study space' }
        ]
      };
      
      roomObjects[building.name] = [];
      
      // Create rooms for this building based on layout
      layout.rooms.forEach((roomLayout, roomIndex) => {
        const roomInfoList = roomInfoArray[building.name];
        const roomData = roomInfoList[roomIndex] || { 
          number: `${building.name}${roomIndex+1}`, 
          name: 'Unknown',
          info: 'Room information not available'
        };
        
        const roomName = roomData.name;
        const roomNumber = roomData.number;
        const roomGroup = new THREE.Group();
        
        // Add to list of all rooms
        roomsList.push({
          number: roomNumber,
          name: roomName,
          building: building.fullName,
          buildingLetter: building.name
        });
        
        // Create visible room boundaries inside the building
        const roomSize = roomLayout.size || { x: 4, z: 4 };
        const roomHeight = buildingHeight - 0.2; // Slightly shorter than building
        const roomGeometry = new THREE.BoxGeometry(roomSize.x, roomHeight, roomSize.z);
        const roomMaterial = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.2
        });
        const roomMesh = new THREE.Mesh(roomGeometry, roomMaterial);
        roomMesh.position.set(roomLayout.pos.x, 0, roomLayout.pos.z);
        roomMesh.userData = {
          type: 'room',
          buildingName: building.name,
          fullBuildingName: building.fullName,
          name: roomName,
          number: roomNumber,
          info: roomData.info,
          position: new THREE.Vector3(roomLayout.pos.x, 0, roomLayout.pos.z) // Store local position
        };
        
        // Create a specific reference point for navigation inside the room
        const navPoint = new THREE.Vector3(roomLayout.pos.x, 0, roomLayout.pos.z);
        
        // Store room in dictionary for search
        roomDictionary[roomNumber] = {
          mesh: roomMesh,
          building: building.name,
          fullBuildingName: building.fullName,
          name: roomName,
          position: navPoint.clone(), // Store local position
          worldPosition: new THREE.Vector3(), // Will be set later
          buildingPosition: buildingGroup.position.clone(), // Store building position
          navPoint: navPoint // Store specific navigation point
        };
        
        roomGroup.add(roomMesh);
        buildingGroup.add(roomGroup);
        
        roomObjects[building.name].push(roomMesh);
        clickableObjects.push(roomMesh);
        roomObjectsList.push(roomMesh);
        
        // Add room number to the door - position appropriately based on room layout
        const doorPosition = {
          x: roomLayout.pos.x,
          y: -0.5,
          z: roomLayout.pos.z + roomSize.z/2 - 0.2
        };
        
        // Create door or entrance marker
        const doorGeometry = new THREE.BoxGeometry(1.5, 2, 0.2);
        const doorMaterial = new THREE.MeshStandardMaterial({
          color: 0x8B4513, // Brown wood color
          roughness: 0.9
        });
        const door = new THREE.Mesh(doorGeometry, doorMaterial);
        door.position.set(doorPosition.x, doorPosition.y, doorPosition.z);
        door.userData = {
          type: 'entrance',
          roomNumber: roomNumber
        };
        buildingGroup.add(door);
        clickableObjects.push(door);
        
        // Add room number sign above door
        const numberCanvas = document.createElement('canvas');
        numberCanvas.width = 128;
        numberCanvas.height = 64;
        const numberContext = numberCanvas.getContext('2d');
        numberContext.fillStyle = '#ffffff';
        numberContext.fillRect(0, 0, numberCanvas.width, numberCanvas.height);
        numberContext.font = 'bold 32px Arial';
        numberContext.fillStyle = '#000000';
        numberContext.textAlign = 'center';
        numberContext.textBaseline = 'middle';
        numberContext.fillText(roomNumber, numberCanvas.width / 2, numberCanvas.height / 2);
        
        const numberTexture = new THREE.CanvasTexture(numberCanvas);
        const numberMaterial = new THREE.MeshBasicMaterial({ 
          map: numberTexture,
          transparent: true,
          side: THREE.DoubleSide
        });
        
        const numberGeometry = new THREE.PlaneGeometry(0.8, 0.4);
        const numberSign = new THREE.Mesh(numberGeometry, numberMaterial);
        numberSign.position.set(doorPosition.x, doorPosition.y + 1.3, doorPosition.z + 0.11);
        buildingGroup.add(numberSign);
        
        // Calculate and store room's world position for navigation
        roomMesh.updateWorldMatrix(true, false);
        const worldPosition = new THREE.Vector3();
        worldPosition.setFromMatrixPosition(roomMesh.matrixWorld);
        roomDictionary[roomNumber].worldPosition.copy(worldPosition);
      });
      
      // Add building name to the top
      const buildingCanvas = document.createElement('canvas');
      buildingCanvas.width = 512;
      buildingCanvas.height = 256; // Increased height for better visibility
      const buildingContext = buildingCanvas.getContext('2d');
      
      // Draw background with border
      buildingContext.fillStyle = '#ffffff';
      buildingContext.fillRect(0, 0, buildingCanvas.width, buildingCanvas.height);
      buildingContext.strokeStyle = '#444444'; // Dark gray border (was red)
      buildingContext.lineWidth = 10;
      buildingContext.strokeRect(5, 5, buildingCanvas.width - 10, buildingCanvas.height - 10);
      
      // Text shadow for better readability
      buildingContext.shadowColor = 'rgba(0, 0, 0, 0.3)';
      buildingContext.shadowBlur = 5;
      buildingContext.shadowOffsetX = 2;
      buildingContext.shadowOffsetY = 2;
      
      // Draw main title (Building letter)
      buildingContext.font = 'bold 96px Arial';
      buildingContext.fillStyle = '#444444'; // Dark gray text (was red)
      buildingContext.textAlign = 'center';
      buildingContext.textBaseline = 'middle';
      buildingContext.fillText(`${building.name}`, buildingCanvas.width / 2, buildingCanvas.height / 3);
      
      // Draw building name
      buildingContext.font = 'bold 36px Arial';
      buildingContext.fillStyle = '#000000';
      buildingContext.fillText(`${building.fullName}`, buildingCanvas.width / 2, buildingCanvas.height * 2/3);
      
      const buildingTexture = new THREE.CanvasTexture(buildingCanvas);
      const buildingLabelMaterial = new THREE.MeshBasicMaterial({ 
        map: buildingTexture,
        transparent: true,
        side: THREE.DoubleSide
      });
      
      // Create a larger label
      const buildingLabelGeometry = new THREE.PlaneGeometry(7, 3.5); // Smaller size (was 10x5)
      const buildingLabel = new THREE.Mesh(buildingLabelGeometry, buildingLabelMaterial);
      
      // Position above building (slightly lower)
      buildingLabel.position.set(0, buildingHeight + 2, 0); // Was buildingHeight + 3
      
      // Make label face the camera (no rotation needed - we'll update in animation loop)
      buildingLabel.userData = {
        type: 'buildingLabel',
        buildingName: building.name
      };
      buildingGroup.add(buildingLabel);
      
      // Add the label to the building objects list so its opacity can be adjusted
      buildingObjectsList.push(buildingLabel);
    });

    // Save room map for search functionality
    setRoomMap(roomDictionary);
    
    // Sort and save the list of rooms
    roomsList.sort((a, b) => a.number.localeCompare(b.number));
    setAllRooms(roomsList);

    // Add pathways connecting buildings
    const pathMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xdddddd, // Light concrete color
      roughness: 0.8,
      metalness: 0.1
    });
    
    // Connect buildings with pathways
    for (let i = 0; i < buildingPositions.length; i++) {
      // Connect buildings in a logical pattern:
      // A to B (vertical), C to D (vertical), E to F (vertical)
      // A to C to E (horizontal), B to D to F (horizontal)
      
      // Get positions of current building
      const pos = buildingPositions[i];
      
      // Connect vertical pairs (A-B, C-D, E-F)
      if (i % 2 === 0 && i + 1 < buildingPositions.length) {
        const nextPos = buildingPositions[i + 1];
        
        // Calculate path dimensions
        const pathLength = Math.abs(nextPos.z - pos.z);
        const pathWidth = 3;
        
        // Create the path
        const pathGeometry = new THREE.PlaneGeometry(pathWidth, pathLength);
        const path = new THREE.Mesh(pathGeometry, pathMaterial);
        
        // Position the path between buildings
        path.position.set(
          pos.x,
          -0.49, // Slightly above ground
          (pos.z + nextPos.z) / 2
        );
        
        // Rotate to align with buildings
        path.rotation.x = -Math.PI / 2;
        
        scene.add(path);
      }
      
      // Connect horizontal rows (A-C-E and B-D-F)
      if ((i < 2 || (i >= 2 && i < 4) || (i >= 4 && i < 6)) && i + 2 < buildingPositions.length) {
        const nextPos = buildingPositions[i + 2];
        
        // Calculate path dimensions
        const pathLength = Math.abs(nextPos.x - pos.x);
        const pathWidth = 3;
        
        // Create the path
        const pathGeometry = new THREE.PlaneGeometry(pathLength, pathWidth);
        const path = new THREE.Mesh(pathGeometry, pathMaterial);
        
        // Position the path between buildings
        path.position.set(
          (pos.x + nextPos.x) / 2,
          -0.49, // Slightly above ground
          pos.z
        );
        
        // Rotate to align with buildings
        path.rotation.x = -Math.PI / 2;
        
        scene.add(path);
      }
    }

    // Create user position marker (map pin style)
    const pinHeadRadius = 0.8;
    const pinHeight = 3.0;
    
    // Create pin head (sphere)
    const pinHeadGeometry = new THREE.SphereGeometry(pinHeadRadius, 16, 16);
    const pinMaterial = new THREE.MeshBasicMaterial({ color: 0xff3333 }); // Red pin
    const pinHead = new THREE.Mesh(pinHeadGeometry, pinMaterial);
    pinHead.position.y = pinHeight - pinHeadRadius;
    
    // Create pin needle (cone)
    const pinNeedleGeometry = new THREE.ConeGeometry(pinHeadRadius * 0.8, pinHeight, 16);
    const pinNeedleMaterial = new THREE.MeshBasicMaterial({ color: 0xdd0000 }); // Darker red
    const pinNeedle = new THREE.Mesh(pinNeedleGeometry, pinNeedleMaterial);
    pinNeedle.position.y = (pinHeight / 2) - pinHeadRadius;
    pinNeedle.rotation.x = Math.PI; // Flip to point downward
    
    // Group the pin parts
    const userMarker = new THREE.Group();
    userMarker.add(pinHead);
    userMarker.add(pinNeedle);
    userMarker.position.y = 10; // Hide initially
    userMarker.name = 'userMarker';
    scene.add(userMarker);

    // Add a shadow below the pin
    const pinShadowGeometry = new THREE.CircleGeometry(pinHeadRadius * 0.7, 16);
    const pinShadowMaterial = new THREE.MeshBasicMaterial({ 
      color: 0x000000, 
      transparent: true, 
      opacity: 0.3 
    });
    const pinShadow = new THREE.Mesh(pinShadowGeometry, pinShadowMaterial);
    pinShadow.rotation.x = -Math.PI / 2; // Lay flat on ground
    pinShadow.position.y = -pinHeight + 0.1; // Just above ground
    userMarker.add(pinShadow);
    
    // Navigation marker (will show when a building/room is selected)
    const navMarkerGeometry = new THREE.CylinderGeometry(0.5, 0, 1, 8);
    const navMarkerMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
    const navMarker = new THREE.Mesh(navMarkerGeometry, navMarkerMaterial);
    navMarker.position.y = 10; // Hide it initially
    navMarker.name = 'navMarker'; // Add name for reference
    scene.add(navMarker);
    
    // Navigation line
    const navLineGeometry = new THREE.BufferGeometry();
    const navLineMaterial = new THREE.LineBasicMaterial({ color: 0xff0000, linewidth: 3 });
    const navLine = new THREE.Line(navLineGeometry, navLineMaterial);
    scene.add(navLine);
    
    // Highlight material for selection
    const highlightMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xffff00,
      emissive: 0xffff00,
      emissiveIntensity: 0.2
    });
    
    // Original materials storage
    const originalMaterials = new Map();

    // Position camera
    camera.position.set(0, 25, 40);
    camera.lookAt(0, 0, 0);

    // Navigation function (for search)
    window.navigateToRoom = (roomNumber) => {
      // Reset all highlights
      scene.traverse((object) => {
        if (object.isMesh && originalMaterials.has(object.id)) {
          object.material = originalMaterials.get(object.id);
          originalMaterials.delete(object.id);
        }
      });
      
      if (roomDictionary[roomNumber]) {
        const roomData = roomDictionary[roomNumber];
        const roomMesh = roomData.mesh;
        
        // Store original material for restoration later
        originalMaterials.set(roomMesh.id, roomMesh.material);
        
        // Apply highlight material
        roomMesh.material = new THREE.MeshStandardMaterial({
          color: 0xffff00,
          transparent: true,
          opacity: 0.5
        });
        
        // Update state for UI
        setSelectedBuilding(roomData.fullBuildingName);
        setSelectedRoom(`${roomNumber} - ${roomData.name}`);
        
        // Get exact world position from the stored nav point
        const buildingWorldPos = roomData.buildingPosition;
        const roomLocalPos = roomData.position;
        
        // Calculate the actual world position of the navigation point
        const worldPos = new THREE.Vector3(
          buildingWorldPos.x + roomLocalPos.x,
          1.5, // Adjusted height for single-floor buildings
          buildingWorldPos.z + roomLocalPos.z
        );
        
        // Position navigation marker at the exact room position (at ground level)
        navMarker.position.set(worldPos.x, 0, worldPos.z);
        
        // Calculate a better view angle for the room
        // Position camera at an optimal distance and angle
        const distanceFromRoom = 8; // Closer to the room
        const heightOffset = 5; // Lower camera height

        // Position camera at a consistent 45-degree angle to the room
        // This provides a clear view from the southwest direction
        const targetPosition = new THREE.Vector3(
          worldPos.x - distanceFromRoom * 0.7071, // 45-degree angle
          heightOffset,
          worldPos.z + distanceFromRoom * 0.7071 // 45-degree angle
        );
        
        // Force disable orbit controls during navigation
        controls.enabled = false;
        
        // Explicitly stop any ongoing camera movement/damping
        controls.target.set(worldPos.x, worldPos.y, worldPos.z);
        controls.update();
        
        // Store start values for animation
        const startTime = Date.now();
        const duration = 2000; // Much slower animation (was 700ms)
        const startPosition = camera.position.clone();
        
        // Calculate the direction vector
        const direction = new THREE.Vector3();
        direction.subVectors(worldPos, targetPosition).normalize();
        
        // Function to animate camera movement with smooth transition
        function animateCamera() {
          const elapsedTime = Date.now() - startTime;
          const progress = Math.min(elapsedTime / duration, 1);
          
          // Smoother easing function (cubic)
          const easeProgress = 1 - Math.pow(1 - progress, 3);
          
          // Move camera position with interpolation
          camera.position.lerpVectors(startPosition, targetPosition, easeProgress);
          
          // Always look directly at the target room during animation
          camera.lookAt(worldPos.x, worldPos.y, worldPos.z);
          
          // Continue animation if not complete
          if (progress < 1) {
            requestAnimationFrame(animateCamera);
          } else {
            // Make final adjustment to ensure we're looking at the room
            camera.position.copy(targetPosition);
            camera.lookAt(worldPos.x, worldPos.y, worldPos.z);
            
            // Update controls target to the room position
            controls.target.set(worldPos.x, worldPos.y, worldPos.z);
            controls.update();
            
            // Make building fully transparent
            scene.traverse((object) => {
              if (object.userData && 
                  object.userData.name === roomData.building && 
                  object.material && 
                  object.material.transparent) {
                object.material.opacity = 0.05;
              }
              // Also make building labels transparent
              if (object.userData && 
                  object.userData.type === 'buildingLabel' && 
                  object.userData.buildingName === roomData.building) {
                object.material.opacity = 0.05;
              }
            });
            
            // Re-enable orbit controls after completion
            controls.enabled = true;
            
            // Update building transparency
            updateBuildingTransparency(true);
          }
        }
        
        // Start animation immediately
        animateCamera();
        
        // Update navigation line based on user marker position
        const linePoints = userMarker.position.y < 5 ? 
          // If user marker is visible, draw line from user position to room
          [
            new THREE.Vector3(userMarker.position.x, -0.48, userMarker.position.z),
            new THREE.Vector3(worldPos.x, -0.48, worldPos.z)
          ] :
          // Otherwise draw line from camera to room
          [
            new THREE.Vector3(camera.position.x, -0.48, camera.position.z),
            new THREE.Vector3(worldPos.x, -0.48, worldPos.z)
          ];
        navLineGeometry.setFromPoints(linePoints);
        
        return true;
      }
      return false;
    };

    // Add click handler to canvas
    let lastClickTime = 0;
    const doubleClickInterval = 300; // 300ms threshold for double-click
    
    // Handle click interactions
    const onClick = (event) => {
      // Get current time for double-click detection
      const currentTime = Date.now();
      const isDoubleClick = (currentTime - lastClickTime) < doubleClickInterval;
      lastClickTime = currentTime;
      
      // Get canvas bounds
      const rect = canvasRef.current.getBoundingClientRect();
      
      // Calculate mouse position in normalized device coordinates (-1 to +1)
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(clickableObjects);

      // Reset all highlights
      scene.traverse((object) => {
        if (object.isMesh && originalMaterials.has(object.id)) {
          object.material = originalMaterials.get(object.id);
          originalMaterials.delete(object.id);
        }
      });

      if (intersects.length > 0) {
        const selected = intersects[0].object;
        const selectedUserData = selected.userData;
        console.log('Clicked on:', selectedUserData.type, selectedUserData); // Log click details
        
        // Check if user double-clicked on the ground to position user marker
        if (selectedUserData.type === 'ground' && isDoubleClick) {
          console.log('Double-clicked on ground');
          // Set user marker position to click point
          const point = intersects[0].point;
          // Position the pin so its tip touches the ground
          userMarker.position.set(point.x, pinHeight, point.z);
          
          // Animate the pin dropping
          const dropStartY = pinHeight + 5;
          const dropEndY = pinHeight;
          const dropStartTime = Date.now();
          const dropDuration = 300;
          
          // Start with the pin above the target point
          userMarker.position.y = dropStartY;
          
          function animatePin() {
            const elapsedTime = Date.now() - dropStartTime;
            const progress = Math.min(elapsedTime / dropDuration, 1);
            
            // Bouncy easing function
            const bounce = Math.sin(progress * Math.PI) * Math.pow(1 - progress, 2) * 2;
            const y = dropEndY + (dropStartY - dropEndY) * (1 - progress) + bounce;
            
            userMarker.position.y = y;
            
            if (progress < 1) {
              requestAnimationFrame(animatePin);
            }
          }
          
          animatePin();
          
          // If there's an active destination, update navigation line
          if (navMarker.position.y < 5) {
            // Create navigation line from user position to destination
            const linePoints = [
              new THREE.Vector3(userMarker.position.x, -0.48, userMarker.position.z),
              new THREE.Vector3(navMarker.position.x, -0.48, navMarker.position.z)
            ];
            navLineGeometry.setFromPoints(linePoints);
          }
        }
        else if (selectedUserData.type === 'building') {
          console.log('Clicked on building:', selectedUserData.name);
          // Store original material for restoration later
          originalMaterials.set(selected.id, selected.material);
          
          // Apply highlight material
          selected.material = highlightMaterial;
          
          // Update state for UI
          setSelectedBuilding(selectedUserData.fullName);
          setSelectedRoom(null);
          
          // Position navigation marker
          navMarker.position.set(
            selected.parent.position.x,
            0,
            selected.parent.position.z
          );
          
          // Create navigation line
          const linePoints = userMarker.position.y < 5 ? 
            // If user marker is visible, draw line from user marker to destination
            [
              new THREE.Vector3(userMarker.position.x, -0.48, userMarker.position.z),
              new THREE.Vector3(selected.parent.position.x, -0.48, selected.parent.position.z)
            ] :
            // Otherwise, draw line from camera to destination
            [
              new THREE.Vector3(camera.position.x, -0.48, camera.position.z),
              new THREE.Vector3(selected.parent.position.x, -0.48, selected.parent.position.z)
            ];
          navLineGeometry.setFromPoints(linePoints);
        }
        else if (selectedUserData.type === 'room') {
          console.log('Clicked on room:', selectedUserData.number);
          // Store original material for restoration later
          originalMaterials.set(selected.id, selected.material);
          
          // Apply highlight material
          selected.material = new THREE.MeshStandardMaterial({
            color: 0xffff00,
            transparent: true,
            opacity: 0.5
          });
          
          // Update state for UI
          setSelectedBuilding(selectedUserData.fullBuildingName);
          setSelectedRoom(`${selectedUserData.number} - ${selectedUserData.name}`);
          
          // Get the exact world position for navigation
          const worldPos = new THREE.Vector3();
          selected.getWorldPosition(worldPos);
          navMarker.position.set(worldPos.x, 0, worldPos.z);
          
          // Create navigation line
          const linePoints = userMarker.position.y < 5 ? 
            // If user marker is visible, draw line from user marker to destination
            [
              new THREE.Vector3(userMarker.position.x, -0.48, userMarker.position.z),
              new THREE.Vector3(worldPos.x, -0.48, worldPos.z)
            ] :
            // Otherwise, draw line from camera to destination
            [
              new THREE.Vector3(camera.position.x, -0.48, camera.position.z),
              new THREE.Vector3(worldPos.x, -0.48, worldPos.z)
            ];
          navLineGeometry.setFromPoints(linePoints);
        }
        else if (selectedUserData.type === 'entrance') {
          console.log('Clicked on entrance for room:', selectedUserData.roomNumber);
          // Navigate to the room with this entrance
          window.navigateToRoom(selectedUserData.roomNumber);
        }
      } else {
        console.log('Clicked on empty space');
        // If clicking on nothing, clear selection
        setSelectedBuilding(null);
        setSelectedRoom(null);
        
        // Hide navigation marker
        navMarker.position.y = 10;
        
        // Clear navigation line
        navLineGeometry.setFromPoints([]);
      }
    };

    canvasRef.current.addEventListener('click', onClick);

    // Update building transparency based on camera distance
    function updateBuildingTransparency(forceUpdate = false) {
      // Process each building
      buildingObjectsList.forEach(buildingMesh => {
        if (!buildingMesh.material || !buildingMesh.material.transparent) return;
        
        // Get building position
        const buildingPosition = new THREE.Vector3();
        buildingMesh.getWorldPosition(buildingPosition);
        
        // Calculate distance from camera to the building
        const distanceToBuilding = camera.position.distanceTo(buildingPosition);
        
        // Set transparency based on distance
        // The closer the camera, the more transparent
        const minDistance = 10; // Further reduced minimum distance for transparency
        const maxDistance = 20; // Reduced maximum distance for full opacity
        let opacityValue = 1.0; // Default opacity
        
        if (distanceToBuilding < minDistance) {
          // Make almost fully transparent when very close
          opacityValue = 0.05;
        } else if (distanceToBuilding < maxDistance) {
          // Linear interpolation between min and max distances
          const factor = (distanceToBuilding - minDistance) / (maxDistance - minDistance);
          opacityValue = 0.05 + factor * 0.95; // Scale from 0.05 to 1.0
        }
        
        // Apply the opacity value
        buildingMesh.material.opacity = opacityValue;
        
        // Special handling for selected rooms
        if (selectedRoom && buildingMesh.userData.type !== 'buildingLabel') {
          const roomNumberMatch = selectedRoom.match(/^(\d+)/);
          if (roomNumberMatch && roomNumberMatch[1]) {
            const roomNumber = roomNumberMatch[1];
            const roomData = roomDictionary[roomNumber];
            
            if (roomData && roomData.building === buildingMesh.userData.name) {
              // This is the building containing our selected room
              // Make it even more transparent
              buildingMesh.material.opacity = 0.05;
              
              // Also make associated building label transparent
              scene.traverse((object) => {
                if (object.userData && 
                    object.userData.type === 'buildingLabel' && 
                    object.userData.buildingName === roomData.building) {
                  object.material.opacity = 0.05;
                }
              });
            }
          }
        }
      });
    }

    // Handle window resize
    const handleResize = () => {
      if (!canvasRef.current || !canvasRef.current.parentElement) return;
      const container = canvasRef.current.parentElement;
      const width = container.clientWidth;
      const height = container.clientHeight;
      
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      console.log('Resized canvas to:', width, height); // Log resize
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial size setup

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      
      // Update building transparency based on camera distance
      updateBuildingTransparency();
      
      // Make building labels face camera (billboard effect)
      scene.traverse((object) => {
        if (object.userData && object.userData.type === 'buildingLabel') {
          // Make label face the camera
          object.quaternion.copy(camera.quaternion);
        }
      });
      
      // Update navigation line when camera moves if user position is not set
      if (navLineGeometry.attributes.position && navMarker.position.y < 5) {
        // Only update the line from camera if user position is not set
        if (userMarker.position.y >= 5) {
          const linePoints = [
            new THREE.Vector3(camera.position.x, -0.48, camera.position.z),
            new THREE.Vector3(navMarker.position.x, -0.48, navMarker.position.z)
          ];
          navLineGeometry.setFromPoints(linePoints);
        }
      }
      
      renderer.render(scene, camera);
    };

    animate();

    // Function to create a brick texture for buildings
    function createBrickTexture(baseColor) {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      
      // Convert base color to RGB
      const r = (baseColor >> 16) & 255;
      const g = (baseColor >> 8) & 255;
      const b = baseColor & 255;
      
      // Fill background with base color
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw brick pattern
      const brickWidth = 32;
      const brickHeight = 16;
      const mortarSize = 2;
      
      // Slight color variation for bricks
      for (let y = 0; y < canvas.height; y += brickHeight) {
        const offsetX = (y % (brickHeight * 2) === 0) ? 0 : brickWidth / 2;
        for (let x = offsetX; x < canvas.width; x += brickWidth) {
          // Random color variation for each brick
          const varR = r - 10 + Math.floor(Math.random() * 20);
          const varG = g - 10 + Math.floor(Math.random() * 20);
          const varB = b - 10 + Math.floor(Math.random() * 20);
          
          ctx.fillStyle = `rgb(${varR}, ${varG}, ${varB})`;
          ctx.fillRect(
            x, 
            y, 
            brickWidth - mortarSize, 
            brickHeight - mortarSize
          );
        }
      }
      
      // Draw some random brick imperfections
      for (let i = 0; i < 100; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const size = 1 + Math.random() * 3;
        
        ctx.fillStyle = `rgba(0, 0, 0, 0.3)`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
      
      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(1, 1);
      
      return texture;
    }

    // Add landmarks around the campus
    function addLandmarks() {
      // Add trees
      const treePositions = [
        { x: -40, z: -20 }, { x: -35, z: -25 }, { x: -30, z: -20 },
        { x: 35, z: -25 }, { x: 40, z: -20 }, { x: 40, z: -30 },
        { x: -15, z: 40 }, { x: 15, z: 40 }, { x: 0, z: 45 },
        { x: -40, z: 15 }, { x: -40, z: 0 }, { x: 40, z: 15 },
      ];
      
      treePositions.forEach(pos => {
        // Tree trunk
        const trunkGeometry = new THREE.CylinderGeometry(0.5, 0.7, 4, 8);
        const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x8B4513 });
        const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
        trunk.position.set(pos.x, 2, pos.z);
        scene.add(trunk);
        
        // Tree top
        const treeSize = 2 + Math.random() * 2;
        const treeGeometry = new THREE.ConeGeometry(treeSize, treeSize * 2, 8);
        const treeMaterial = new THREE.MeshStandardMaterial({ 
          color: 0x2d5d2a, 
          roughness: 0.8 
        });
        const treeTop = new THREE.Mesh(treeGeometry, treeMaterial);
        treeTop.position.set(pos.x, 5 + treeSize/2, pos.z);
        scene.add(treeTop);
      });
      
      // Add benches
      const benchPositions = [
        { x: -15, z: 0, rotation: 0 },
        { x: 15, z: 0, rotation: 0 },
        { x: 0, z: 30, rotation: Math.PI/2 },
        { x: -30, z: -30, rotation: Math.PI/4 },
        { x: 30, z: -30, rotation: -Math.PI/4 }
      ];
      
      benchPositions.forEach(pos => {
        // Bench seat
        const seatGeometry = new THREE.BoxGeometry(3, 0.3, 1);
        const seatMaterial = new THREE.MeshStandardMaterial({ color: 0x8B4513 });
        const seat = new THREE.Mesh(seatGeometry, seatMaterial);
        seat.position.set(pos.x, 0.6, pos.z);
        seat.rotation.y = pos.rotation;
        scene.add(seat);
        
        // Bench legs
        [-1, 1].forEach(side => {
          const legGeometry = new THREE.BoxGeometry(0.2, 0.6, 1);
          const leg = new THREE.Mesh(legGeometry, seatMaterial);
          
          // Position legs on each side of the bench
          const offset = new THREE.Vector3(side * 1.2, -0.3, 0);
          offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), pos.rotation);
          
          leg.position.set(
            pos.x + offset.x,
            0.3,
            pos.z + offset.z
          );
          leg.rotation.y = pos.rotation;
          scene.add(leg);
        });
      });
      
      // Add campus monument sign at center entrance
      const monumentBaseGeometry = new THREE.BoxGeometry(12, 1.5, 3);
      const monumentBaseMaterial = new THREE.MeshStandardMaterial({ color: 0xdddddd });
      const monumentBase = new THREE.Mesh(monumentBaseGeometry, monumentBaseMaterial);
      monumentBase.position.set(0, 0.75, 35);
      scene.add(monumentBase);
      
      // Monument sign
      const signCanvas = document.createElement('canvas');
      signCanvas.width = 512;
      signCanvas.height = 128;
      const signCtx = signCanvas.getContext('2d');
      
      // Draw sign background
      signCtx.fillStyle = '#ffffff';
      signCtx.fillRect(0, 0, 512, 128);
      
      // Add text
      signCtx.font = 'bold 48px Arial';
      signCtx.fillStyle = '#003366';
      signCtx.textAlign = 'center';
      signCtx.textBaseline = 'middle';
      signCtx.fillText('UNIVERSITY CAMPUS', 256, 64);
      
      const signTexture = new THREE.CanvasTexture(signCanvas);
      const signMaterial = new THREE.MeshBasicMaterial({ 
        map: signTexture,
        side: THREE.DoubleSide
      });
      
      const signGeometry = new THREE.PlaneGeometry(10, 2.5);
      const sign = new THREE.Mesh(signGeometry, signMaterial);
      sign.position.set(0, 3, 35);
      scene.add(sign);
    }
    
    // Call the function to add landmarks
    addLandmarks();

    // If we have a shared location, place the pin there
    if (sharedLocation) {
      // Set user marker position to shared coordinates
      userMarker.position.set(sharedLocation.x, pinHeight, sharedLocation.z);
      
      // Center the camera on the shared location
      camera.position.set(sharedLocation.x + 15, 15, sharedLocation.z + 15);
      controls.target.set(sharedLocation.x, 0, sharedLocation.z);
      controls.update();
      
      // Animate the pin dropping
      const dropStartY = pinHeight + 5;
      const dropEndY = pinHeight;
      const dropStartTime = Date.now();
      const dropDuration = 300;
      
      // Start with the pin above the target point
      userMarker.position.y = dropStartY;
      
      function animatePin() {
        const elapsedTime = Date.now() - dropStartTime;
        const progress = Math.min(elapsedTime / dropDuration, 1);
        
        // Bouncy easing function
        const bounce = Math.sin(progress * Math.PI) * Math.pow(1 - progress, 2) * 2;
        const y = dropEndY + (dropStartY - dropEndY) * (1 - progress) + bounce;
        
        userMarker.position.y = y;
        
        if (progress < 1) {
          requestAnimationFrame(animatePin);
        }
      }
      
      animatePin();
    }

    // Store the scene for later reference
    if (canvasRef.current) {
      canvasRef.current.__scene = scene;
    }

    // Cleanup function
    return () => {
      window.removeEventListener('resize', handleResize);
      if (canvasRef.current) {
        canvasRef.current.removeEventListener('click', onClick);
      }
      
      // Dispose of Three.js resources
      renderer.dispose();
      scene.traverse(object => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach(material => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
      
      // Remove global navigate function
      delete window.navigateToRoom;
    };
  }, []);
  
  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    setSearchError(null); // Clear previous errors

    if (!searchQuery.trim()) {
      setSearchError('Please enter a room number.');
      return;
    }
    
    const roomNumber = searchQuery.trim();
    const room = roomMap[roomNumber];

    if (room) {
      setSelectedRoom(room.number); 
      
      // Trigger navigation to the found room
      if (window.navigateToRoom) {
        const success = window.navigateToRoom(roomNumber);
        if (!success) {
          // This case might not happen if roomMap check already passed, but good for safety
          setSearchError(`Could not navigate to room ${roomNumber}.`);
        }
      } else {
        setSearchError('Navigation function is not available.');
      }
    } else {
      setSearchError(`Room "${roomNumber}" not found.`);
    }
  };
  
  // Handle room selection from the list
  const handleRoomSelect = (roomNumber) => {
    const room = roomMap[roomNumber];
    if (room) {
      setSearchQuery(roomNumber); // Update search input
      setSelectedRoom(room.number); 
      // Trigger navigation
      if (canvasRef.current && canvasRef.current.__navigateToRoom) {
        canvasRef.current.__navigateToRoom(roomNumber);
      }
    }
  };

  // Function to generate share link with coordinates
  const generateShareLink = () => {
    if (userMarker.position.y >= 5) {
      // User marker is not placed yet
      return null;
    }
    
    // Get the coordinates with fixed precision
    const x = userMarker.position.x.toFixed(2);
    const z = userMarker.position.z.toFixed(2);
    
    // Create a URL with coordinates as query parameters
    const baseUrl = window.location.origin + window.location.pathname;
    const shareUrl = `${baseUrl}?x=${x}&z=${z}`;
    
    return shareUrl;
  };
  
  // Handle share button click
  const handleShareClick = () => {
    const link = generateShareLink();
    if (link) {
      setShareLink(link);
      setShareModalOpen(true);
      
      // Create pulsing animation under the pin
      if (canvasRef.current && canvasRef.current.__scene) {
        const scene = canvasRef.current.__scene;
        const userMarker = scene.getObjectByName('userMarker');
        
        if (userMarker) {
          // Remove any existing pulse circle first
          const existingPulse = userMarker.getObjectByName('pulseCircle');
          if (existingPulse) {
            userMarker.remove(existingPulse);
          }
          
          // Create a new pulsing circle
          const circleGeometry = new THREE.CircleGeometry(1, 32);
          const circleMaterial = new THREE.MeshBasicMaterial({
            color: 0x3498db, // Blue color
            transparent: true,
            opacity: 0.7
          });
          const pulseCircle = new THREE.Mesh(circleGeometry, circleMaterial);
          
          // Position it above the ground to be more visible
          pulseCircle.position.set(0, -0.4, 0);
          pulseCircle.rotation.x = -Math.PI / 2; // Lay flat on ground
          pulseCircle.name = 'pulseCircle';
          userMarker.add(pulseCircle);
          
          // Animate the pulse with better visibility
          let scale = 1;
          let growing = true;
          const minScale = 1;
          const maxScale = 3;
          const pulseSpeed = 0.05;
          
          function animatePulse() {
            if (growing) {
              scale += pulseSpeed;
              if (scale >= maxScale) {
                growing = false;
              }
            } else {
              scale -= pulseSpeed;
              if (scale <= minScale) {
                growing = true;
              }
            }
            
            if (pulseCircle) {
              pulseCircle.scale.set(scale, scale, scale);
            }
            
            // Continue animation if modal is open
            if (shareModalOpen) {
              requestAnimationFrame(animatePulse);
            } else if (pulseCircle && pulseCircle.parent) {
              // Remove pulse circle when modal is closed
              pulseCircle.parent.remove(pulseCircle);
            }
          }
          
          // Start the animation
          animatePulse();
        }
      }
    } else {
      alert('Please place your pin on the map first by double-clicking somewhere.');
    }
  };
  
  // Copy link to clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareLink).then(() => {
      // Show success message or feedback
      alert('Link copied to clipboard!');
      
      // Close modal after a short delay
      setTimeout(() => {
        setShareModalOpen(false);
      }, 500);
    }).catch(err => {
      console.error('Failed to copy: ', err);
      alert('Failed to copy link. Please copy it manually.');
    });
  };
  
  // Parse URL parameters on component mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const xParam = params.get('x');
    const zParam = params.get('z');
    
    if (xParam && zParam) {
      // Store params to be used after scene is initialized
      const storedParams = {
        x: parseFloat(xParam),
        z: parseFloat(zParam)
      };
      
      // Set a flag on the canvasRef to use in the main useEffect
      canvasRef.current = canvasRef.current || {};
      canvasRef.current.__sharedLocation = storedParams;
    }
  }, []);

  return (
    <div className="map-container">
      <div className="campus-map-container">
        <canvas ref={canvasRef} />
        
        {/* New Search Container - Top Center */}
        <div className="map-search-container"> 
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              className="search-input-field"
              placeholder="Find room (e.g., 101)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-icon-button">
              <MagnifyingGlassIcon /> 
            </button>
          </form>
          {searchError && <div className="search-error">{searchError}</div>}
        </div>
        
        <div className="map-controls">
          {selectedBuilding || selectedRoom ? (
            <div className="selected-info">
              {selectedBuilding && <h3>{selectedBuilding}</h3>}
              {selectedRoom && <h4>Room {selectedRoom}</h4>}
              <button 
                className="clear-btn" 
                onClick={() => {
                  setSelectedBuilding(null);
                  setSelectedRoom(null);
                  // Reset navigation marker
                  if (canvasRef.current && canvasRef.current.__scene) {
                    const scene = canvasRef.current.__scene;
                    const navMarker = scene.getObjectByName('navMarker');
                    if (navMarker) {
                      navMarker.position.y = 10; // Move it up to hide it
                    }
                  }
                }}
              >
                Clear Route
              </button>
            </div>
          ) : (
            <button 
              className="share-btn" 
              onClick={handleShareClick}
            >
              Share Pin Location
            </button>
          )}
        </div>
        
        {/* Share Modal */}
        {shareModalOpen && (
          <div className="share-modal">
            <div className="share-modal-content">
              <h3>Share Your Location</h3>
              <p>Share this link with others to show your pin location:</p>
              
              <div className="share-link-container">
                <input 
                  type="text" 
                  value={shareLink} 
                  readOnly 
                  className="share-link-input"
                />
                <button 
                  className="copy-btn"
                  onClick={copyToClipboard}
                >
                  Copy
                </button>
              </div>
              
              <button 
                className="close-modal-btn"
                onClick={() => setShareModalOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
      
      <div className="campus-tour-guide" style={{ width: '100%', maxWidth: 'none' }}>
        {/* Existing code */}
      </div>
    </div>
  );
} 