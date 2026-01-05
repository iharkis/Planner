class FloorPlanner {
    constructor() {
        this.canvas = document.getElementById('floorPlanCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.currentTool = 'room';
        this.selectedFurniture = null;

        this.roomPoints = [];
        this.roomClosed = false;
        this.doors = [];
        this.windows = [];
        this.furniture = [];

        this.draggedItem = null;
        this.dragOffset = { x: 0, y: 0 };
        this.tempPoint = null;

        this.initCanvas();
        this.initEventListeners();
        this.draw();
    }

    initCanvas() {
        const container = this.canvas.parentElement;
        const rect = container.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;

        window.addEventListener('resize', () => {
            const rect = container.getBoundingClientRect();
            this.canvas.width = rect.width;
            this.canvas.height = rect.height;
            this.draw();
        });
    }

    initEventListeners() {
        const toolButtons = document.querySelectorAll('.tool-btn');
        toolButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (btn.dataset.tool === 'clear') {
                    this.clearAll();
                    return;
                }

                toolButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentTool = btn.dataset.tool;

                const furniturePanel = document.getElementById('furniturePanel');
                furniturePanel.style.display = this.currentTool === 'furniture' ? 'block' : 'none';

                this.updateInfo();
            });
        });

        const furnitureButtons = document.querySelectorAll('.furniture-btn');
        furnitureButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                furnitureButtons.forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                this.selectedFurniture = btn.dataset.furniture;
            });
        });

        this.canvas.addEventListener('mousedown', (e) => this.handleStart(e));
        this.canvas.addEventListener('mousemove', (e) => this.handleMove(e));
        this.canvas.addEventListener('mouseup', (e) => this.handleEnd(e));

        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.handleStart(e.touches[0]);
        });
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            this.handleMove(e.touches[0]);
        });
        this.canvas.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.handleEnd(e.changedTouches[0]);
        });
    }

    getCanvasPoint(e) {
        const rect = this.canvas.getBoundingClientRect();
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    }

    handleStart(e) {
        const point = this.getCanvasPoint(e);

        if (this.currentTool === 'select') {
            this.draggedItem = this.findItemAtPoint(point);
            if (this.draggedItem) {
                this.dragOffset = {
                    x: point.x - this.draggedItem.x,
                    y: point.y - this.draggedItem.y
                };
            }
        } else if (this.currentTool === 'room') {
            this.addRoomPoint(point);
        } else if (this.currentTool === 'door') {
            this.addDoor(point);
        } else if (this.currentTool === 'window') {
            this.addWindow(point);
        } else if (this.currentTool === 'furniture' && this.selectedFurniture) {
            this.addFurniture(point);
        }

        this.draw();
    }

    handleMove(e) {
        const point = this.getCanvasPoint(e);

        if (this.currentTool === 'select' && this.draggedItem) {
            this.draggedItem.x = point.x - this.dragOffset.x;
            this.draggedItem.y = point.y - this.dragOffset.y;
            this.draw();
        } else if (this.currentTool === 'room' && !this.roomClosed) {
            this.tempPoint = point;
            this.draw();
        }
    }

    handleEnd(e) {
        if (this.currentTool === 'select') {
            this.draggedItem = null;
        }
    }

    addRoomPoint(point) {
        if (this.roomClosed) {
            return;
        }

        if (this.roomPoints.length > 2) {
            const firstPoint = this.roomPoints[0];
            const distance = Math.sqrt(
                Math.pow(point.x - firstPoint.x, 2) +
                Math.pow(point.y - firstPoint.y, 2)
            );

            if (distance < 20) {
                this.roomClosed = true;
                this.tempPoint = null;
                this.updateInfo();
                return;
            }
        }

        this.roomPoints.push(point);
        this.updateInfo();
    }

    addDoor(point) {
        if (!this.roomClosed) {
            this.updateInfo('Please finish drawing the room first');
            return;
        }

        this.doors.push({
            x: point.x,
            y: point.y,
            width: 60,
            height: 10,
            rotation: 0
        });
    }

    addWindow(point) {
        if (!this.roomClosed) {
            this.updateInfo('Please finish drawing the room first');
            return;
        }

        this.windows.push({
            x: point.x,
            y: point.y,
            width: 80,
            height: 10
        });
    }

    addFurniture(point) {
        if (!this.roomClosed) {
            this.updateInfo('Please finish drawing the room first');
            return;
        }

        const furnitureData = {
            sofa: { width: 120, height: 60, color: '#9b59b6', label: 'Sofa' },
            chair: { width: 50, height: 50, color: '#e67e22', label: 'Chair' },
            table: { width: 100, height: 100, color: '#95a5a6', label: 'Table' },
            bed: { width: 140, height: 100, color: '#3498db', label: 'Bed' },
            desk: { width: 120, height: 60, color: '#16a085', label: 'Desk' },
            cabinet: { width: 80, height: 40, color: '#c0392b', label: 'Cabinet' }
        };

        const data = furnitureData[this.selectedFurniture];
        this.furniture.push({
            type: this.selectedFurniture,
            x: point.x,
            y: point.y,
            ...data
        });
    }

    findItemAtPoint(point) {
        for (let item of [...this.furniture, ...this.doors, ...this.windows].reverse()) {
            const halfWidth = item.width / 2;
            const halfHeight = item.height / 2;

            if (point.x >= item.x - halfWidth &&
                point.x <= item.x + halfWidth &&
                point.y >= item.y - halfHeight &&
                point.y <= item.y + halfHeight) {
                return item;
            }
        }
        return null;
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.fillStyle = '#f9f9f9';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.drawGrid();
        this.drawRoom();
        this.drawWindows();
        this.drawDoors();
        this.drawFurniture();
    }

    drawGrid() {
        const gridSize = 20;
        this.ctx.strokeStyle = '#e0e0e0';
        this.ctx.lineWidth = 0.5;

        for (let x = 0; x < this.canvas.width; x += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();
        }

        for (let y = 0; y < this.canvas.height; y += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }
    }

    drawRoom() {
        if (this.roomPoints.length === 0) return;

        this.ctx.fillStyle = 'rgba(52, 152, 219, 0.1)';
        this.ctx.strokeStyle = '#2c3e50';
        this.ctx.lineWidth = 3;

        this.ctx.beginPath();
        this.ctx.moveTo(this.roomPoints[0].x, this.roomPoints[0].y);

        for (let i = 1; i < this.roomPoints.length; i++) {
            this.ctx.lineTo(this.roomPoints[i].x, this.roomPoints[i].y);
        }

        if (this.tempPoint && !this.roomClosed) {
            this.ctx.lineTo(this.tempPoint.x, this.tempPoint.y);
        }

        if (this.roomClosed) {
            this.ctx.closePath();
            this.ctx.fill();
        }

        this.ctx.stroke();

        this.roomPoints.forEach((point, index) => {
            this.ctx.fillStyle = index === 0 ? '#e74c3c' : '#3498db';
            this.ctx.beginPath();
            this.ctx.arc(point.x, point.y, 6, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }

    drawDoors() {
        this.doors.forEach(door => {
            this.ctx.save();
            this.ctx.translate(door.x, door.y);
            this.ctx.rotate(door.rotation * Math.PI / 180);

            this.ctx.fillStyle = '#8B4513';
            this.ctx.fillRect(-door.width / 2, -door.height / 2, door.width, door.height);

            this.ctx.strokeStyle = '#654321';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.arc(-door.width / 2, 0, door.width, -Math.PI / 2, 0);
            this.ctx.stroke();

            this.ctx.restore();
        });
    }

    drawWindows() {
        this.windows.forEach(window => {
            this.ctx.fillStyle = '#87CEEB';
            this.ctx.fillRect(
                window.x - window.width / 2,
                window.y - window.height / 2,
                window.width,
                window.height
            );

            this.ctx.strokeStyle = '#4682B4';
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(
                window.x - window.width / 2,
                window.y - window.height / 2,
                window.width,
                window.height
            );

            this.ctx.beginPath();
            this.ctx.moveTo(window.x, window.y - window.height / 2);
            this.ctx.lineTo(window.x, window.y + window.height / 2);
            this.ctx.stroke();
        });
    }

    drawFurniture() {
        this.furniture.forEach(item => {
            this.ctx.fillStyle = item.color;
            this.ctx.fillRect(
                item.x - item.width / 2,
                item.y - item.height / 2,
                item.width,
                item.height
            );

            this.ctx.strokeStyle = '#2c3e50';
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(
                item.x - item.width / 2,
                item.y - item.height / 2,
                item.width,
                item.height
            );

            this.ctx.fillStyle = 'white';
            this.ctx.font = '12px sans-serif';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(item.label, item.x, item.y);
        });
    }

    updateInfo(customMessage) {
        const infoText = document.getElementById('infoText');

        if (customMessage) {
            infoText.textContent = customMessage;
            setTimeout(() => this.updateInfo(), 2000);
            return;
        }

        const messages = {
            room: this.roomClosed
                ? 'Room complete! Switch to another tool to add items.'
                : `Tap to add points to the room outline. ${this.roomPoints.length > 2 ? 'Tap the first point to close.' : ''}`,
            door: 'Tap to place a door',
            window: 'Tap to place a window',
            furniture: this.selectedFurniture
                ? `Tap to place ${this.selectedFurniture}`
                : 'Select a furniture type first',
            select: 'Tap and drag items to move them'
        };

        infoText.textContent = messages[this.currentTool] || '';
    }

    clearAll() {
        if (confirm('Clear everything?')) {
            this.roomPoints = [];
            this.roomClosed = false;
            this.doors = [];
            this.windows = [];
            this.furniture = [];
            this.tempPoint = null;
            this.draw();
            this.updateInfo();
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new FloorPlanner();
});
