class VirtualDevice {
  constructor(id, hasInternet = false) {
    this.id = id;
    this.hasInternet = hasInternet;
    this.packets = [];
  }

  // Receive packet (avoid duplicates)
  receive(packet) {
    const exists = this.packets.find(p => p.packetId === packet.packetId);
    if (!exists) {
      this.packets.push(packet);
    }
  }

  // Broadcast packets to other devices
  broadcast(devices) {
    for (const device of devices) {
      if (device.id === this.id) continue;

      this.packets.forEach(packet => {
        if (packet.ttl > 0) {
          const newPacket = {
            ...packet,
            ttl: packet.ttl - 1   //  decrease TTL per hop
          };
          device.receive(newPacket);
        }
      });
    }
  }
}

export default VirtualDevice;