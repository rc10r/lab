// IR booster pod for the M5Stack Cardputer ADV — parametric OpenSCAD model.
//
// Concept: a 3 mm tray sits under the far half of the Cardputer. Steel washers set
// into the tray hold it there with the Cardputer's own base magnets, and low side
// lips keep it from sliding. Past the Cardputer's top edge the tray carries a
// "head": a small box with the driver board and 4 IR LEDs on the front face
// (outer two angled outward). A gap between the Cardputer and the head leaves the top-edge ports
// reachable and lets the Grove cable loop down into the head.
//
// Axes: X = Cardputer width (left→right), Y = away from the user (the direction
// the IR points), Z = up. The Cardputer lies keyboard-up at x 0..84, y 0..54, z 0..19.6.
//
// Render:  openscad -D 'part="tray"' -o tray.stl enclosure.scad
//          openscad -D 'part="lid"'  -o lid.stl  enclosure.scad
// Print:   PETG or PLA, 0.2 mm layers, tray upside-down is NOT needed (flat base),
//          lid flat. No supports except for the LED holes (bridged, fine without).
//
// MEASURE BEFORE PRINTING: magnet positions under the Cardputer (hold a washer
// against the base to find them), and where the Grove / USB-C ports sit on the
// top edge (sets grove_slot_x and cable_gap).

part = "assembly";          // "assembly" | "tray" | "lid" | "print"

/* [Cardputer ADV — datasheet 84.0 x 54.0 x 19.6 mm] */
cp_w = 84.0;
cp_d = 54.0;
cp_h = 19.6;
fit  = 0.4;                 // clearance between the Cardputer and the side lips

/* [Tray] */
base_t      = 3.0;          // tray thickness under the Cardputer
tray_under  = 40;           // how far the tray reaches under the Cardputer (from its top edge)
lip_t       = 2.0;          // side lip wall thickness
lip_h       = 4.0;          // side lip height above the tray surface
cable_gap   = 14;           // space between the Cardputer's top edge and the head
washer_d    = 16.4;         // M8 steel washer (16 mm OD) + clearance
washer_t    = 1.8;          // pocket depth (M8 washer is 1.6 mm)
washer_pos  = [[21, 34], [63, 34]];  // [x, y] in Cardputer coords — move over the magnets

/* [Head] */
head_d      = 20;           // head depth (Y)
wall        = 2.0;
head_h      = base_t + cp_h;   // head top flush with the Cardputer's top face
led_d       = 5.15;         // 5 mm LED hole
led_z       = 11;           // LED centre height above the tray underside
led_x       = [14, 34, 54, 74];  // LED centres along X (Cardputer coords)
led_tilt    = [15, 0, 0, -15];   // outward yaw per LED (deg); outer two fan out
grove_slot_x = 42;          // centre of the cable slot in the head's back wall
grove_slot_w = 12;
grove_slot_h = 8;
boss_d      = 5.0;          // lid screw bosses (M2 self-tapping, 1.8 mm pilot)
pilot_d     = 1.8;
lid_t       = 2.0;

$fn = 48;

// Derived
tx0 = -lip_t - fit;                     // tray outer X range
tx1 = cp_w + fit + lip_t;
tw  = tx1 - tx0;
ty0 = cp_d - tray_under;                // tray starts under the Cardputer
hy0 = cp_d + cable_gap;                 // head back wall
hy1 = hy0 + head_d;                     // head front face (LEDs)
boss_xy = [[tx0 + wall + boss_d/2, hy0 + wall + boss_d/2],
           [tx1 - wall - boss_d/2, hy0 + wall + boss_d/2],
           [tx0 + wall + boss_d/2, hy1 - wall - boss_d/2],
           [tx1 - wall - boss_d/2, hy1 - wall - boss_d/2]];

module tray() {
    difference() {
        union() {
            // base plate, from under the Cardputer through the gap to the head front
            translate([tx0, ty0, -base_t]) cube([tw, hy1 - ty0, base_t]);
            // side lips along the Cardputer
            for (x = [tx0, cp_w + fit])
                translate([x, ty0, 0]) cube([lip_t, cp_d - ty0, lip_h]);
            // head shell
            difference() {
                translate([tx0, hy0, -base_t]) cube([tw, head_d, head_h]);
                translate([tx0 + wall, hy0 + wall, 0])
                    cube([tw - 2*wall, head_d - 2*wall, head_h]);
            }
            // lid screw bosses
            for (p = boss_xy) translate([p[0], p[1], 0]) cylinder(d = boss_d, h = head_h - base_t);
        }
        // washer pockets (top face of the tray, under the Cardputer)
        for (p = washer_pos) translate([p[0], p[1], -washer_t]) cylinder(d = washer_d, h = washer_t + 0.01);
        // LED holes through the front face, outer ones yawed outward
        for (i = [0 : len(led_x) - 1])
            translate([led_x[i], hy1 - wall/2, led_z - base_t])
                rotate([0, 0, led_tilt[i]]) rotate([-90, 0, 0])
                    cylinder(d = led_d, h = 3*wall, center = true);
        // Grove cable slot in the back wall, from the floor up
        translate([grove_slot_x - grove_slot_w/2, hy0 - 1, 0])
            cube([grove_slot_w, wall + 2, grove_slot_h]);
        // boss pilot holes
        for (p = boss_xy) translate([p[0], p[1], 2]) cylinder(d = pilot_d, h = head_h);
    }
}

module lid() {
    difference() {
        translate([tx0, hy0, 0]) cube([tw, head_d, lid_t]);
        for (p = boss_xy) translate([p[0], p[1], -1]) cylinder(d = 2.4, h = lid_t + 2);
        // countersink-ish recess for the screw heads
        for (p = boss_xy) translate([p[0], p[1], lid_t - 0.8]) cylinder(d = 4.2, h = 1);
    }
}

// Ghosts for the assembly view only
module cardputer_ghost() {
    color("#3a3a3a", 0.35) translate([0, 0, 0]) cube([cp_w, cp_d, cp_h]);
    // screen + keyboard hint on the top face
    color("#7fb3ff", 0.5) translate([8, 30, cp_h]) cube([40, 20, 0.2]);
    color("#cccccc", 0.5) translate([4, 3, cp_h]) cube([76, 24, 0.2]);
}

module leds_ghost() {
    for (i = [0 : len(led_x) - 1])
        color(i == 0 || i == 3 ? "#b05ad8" : "#6a3fa0")
            translate([led_x[i], hy1 - wall, led_z - base_t])
                rotate([0, 0, led_tilt[i]]) rotate([-90, 0, 0]) {
                    cylinder(d = 5, h = 6);
                    translate([0, 0, 6]) sphere(d = 5);
                    translate([0, 0, -1]) cylinder(d = 5.8, h = 1);
                }
}

module board_ghost() {
    // 60 x 14 mm perfboard lying on the head floor, plus the electrolytic cap
    color("#2e7d32") translate([tx0 + 12, hy0 + wall + 1, 0.5]) cube([60, head_d - 2*wall - 2, 1.6]);
    color("#1565c0") translate([tx0 + 20, (hy0 + hy1)/2, 2.1]) cylinder(d = 8, h = 12);
}

module grove_cable_ghost() {
    color("#e0c000") hull() {
        translate([grove_slot_x, cp_d + 1, 8]) sphere(d = 3);
        translate([grove_slot_x, hy0 - 2, 3]) sphere(d = 3);
    }
}

if (part == "assembly") {
    color("#d8d8d8") tray();
    color("#bdbdbd", 0.6) translate([0, 0, head_h - base_t]) lid();
    cardputer_ghost();
    leds_ghost();
    board_ghost();
    grove_cable_ghost();
} else if (part == "tray") {
    tray();
} else if (part == "lid") {
    lid();
} else if (part == "print") {
    tray();
    translate([0, hy1 + 10 - hy0, 0]) lid();
}
