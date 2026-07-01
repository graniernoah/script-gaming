class World {
    constructor() {
        this.platforms = [];
        this.enemies = [];
        this.items = [];
        this.generateLevel();
    }

    generateLevel() {
        // Ground
        this.platforms.push({
            x: 0,
            y: 550,
            width: 800,
            height: 50
        });

        // Platforms
        this.platforms.push({
            x: 100,
            y: 480,
            width: 150,
            height: 20
        });

        this.platforms.push({
            x: 350,
            y: 420,
            width: 150,
            height: 20
        });

        this.platforms.push({
            x: 600,
            y: 360,
            width: 150,
            height: 20
        });

        this.platforms.push({
            x: 50,
            y: 320,
            width: 120,
            height: 20
        });

        this.platforms.push({
            x: 650,
            y: 280,
            width: 120,
            height: 20
        });

        // Generate enemies
        this.enemies.push(new Enemy(150, 430, 'goblin'));
        this.enemies.push(new Enemy(450, 370, 'goblin'));
        this.enemies.push(new Enemy(700, 300, 'orc'));
        this.enemies.push(new Enemy(300, 250, 'goblin'));
    }

    update(player) {
        // Update enemies
        for (let enemy of this.enemies) {
            enemy.update(player, this.platforms);
        }

        // Check collision between player and enemies
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const enemy = this.enemies[i];
            
            // Check if player attacks enemy
            if (enemy.isDead()) {
                // Drop loot
                const loot = enemy.getLoot();
                for (let item of loot) {
                    player.addItem(item);
                }
                
                player.gainExperience(enemy.xpReward);
                this.enemies.splice(i, 1);
            }
        }
    }

    checkPlayerEnemyCollision(player) {
        for (let enemy of this.enemies) {
            if (this.checkCollision(player, enemy)) {
                // Enemy touches player - deal damage
                if (enemy.attackCooldown === 0) {
                    enemy.attack_player(player);
                }
            }
        }
    }

    checkCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }

    draw(ctx) {
        // Draw platforms
        for (let platform of this.platforms) {
            ctx.fillStyle = '#666666';
            ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
            
            // Platform outline
            ctx.strokeStyle = '#999999';
            ctx.lineWidth = 2;
            ctx.strokeRect(platform.x, platform.y, platform.width, platform.height);
            
            // Platform pattern
            ctx.fillStyle = '#888888';
            for (let i = 0; i < platform.width; i += 10) {
                ctx.fillRect(platform.x + i, platform.y, 5, platform.height);
            }
        }

        // Draw enemies
        for (let enemy of this.enemies) {
            enemy.draw(ctx);
        }
    }
}
