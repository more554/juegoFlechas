
class ritmo extends Phaser.Scene {
    constructor() {
        super({ key: 'ritmo' });

        // VARIABLES DE CONFIGURACIÓN
        this.RECEPTOR_Y = 100;   // Posición Y de impacto (arriba)
        this.SPAWN_Y = 550;      // Nivel de spawn (abajo)
        this.SCROLL_SPEED = 700; // Píxeles por segundo

        this.mapa =[];


        
        this.LANE_X = [260, 340, 420, 500]; 
        
   
        this.KEYS = ['LEFT', 'DOWN', 'UP', 'RIGHT'];

        // ESTADO INTERNO DEL JUEGO
        this.songAudio = null;
        this.songStartTime = 0;
        this.score = 0;

        // Estructura de un Beatmap temporal corregida
        this.beatmap = [
            {"time":2.4002999999999997,"lane":3},{"time":2.4002999999999997,"lane":3},{"time":2.517,"lane":0},{"time":2.517,"lane":0},{"time":2.6502999999999997,"lane":3},{"time":2.6502999999999997,"lane":3},{"time":2.8337000000000003,"lane":0},{"time":2.8337000000000003,"lane":0},{"time":3.0002999999999997,"lane":3},{"time":3.0002999999999997,"lane":3},{"time":3.1669999999999994,"lane":0},{"time":3.1669999999999994,"lane":0},{"time":3.3004000000000002,"lane":3},{"time":3.3004000000000002,"lane":3},{"time":3.4671,"lane":0},{"time":3.4671,"lane":0},{"time":3.6338,"lane":3},{"time":3.6338,"lane":3},{"time":3.8171,"lane":0},{"time":3.8171,"lane":0},{"time":3.9676,"lane":3},{"time":3.9676,"lane":3},{"time":4.1505,"lane":0},{"time":4.1505,"lane":0},{"time":4.3005,"lane":3},{"time":4.3005,"lane":3},{"time":4.467299999999999,"lane":0},{"time":4.467299999999999,"lane":0},{"time":4.600700000000001,"lane":3},{"time":4.600700000000001,"lane":3},{"time":4.7839,"lane":0},{"time":4.7839,"lane":0},{"time":4.9005,"lane":3},{"time":4.9005,"lane":3},{"time":5.0672999999999995,"lane":0},{"time":5.0672999999999995,"lane":0},{"time":5.2006000000000006,"lane":3},{"time":5.2006000000000006,"lane":3},{"time":5.384,"lane":0},{"time":5.384,"lane":0},{"time":5.534,"lane":1},{"time":5.534,"lane":1},{"time":5.734,"lane":1},{"time":5.734,"lane":1},{"time":5.884,"lane":1},{"time":5.884,"lane":1},{"time":6.050700000000001,"lane":1},{"time":6.050700000000001,"lane":1},{"time":6.234100000000001,"lane":1},{"time":6.234100000000001,"lane":1},{"time":6.4007000000000005,"lane":1},{"time":6.4007000000000005,"lane":1},{"time":6.550799999999999,"lane":1},{"time":6.550799999999999,"lane":1},{"time":6.717899999999999,"lane":1},{"time":6.717899999999999,"lane":1},{"time":6.884300000000001,"lane":1},{"time":6.884300000000001,"lane":1},{"time":7.0676000000000005,"lane":3},{"time":7.0676000000000005,"lane":3},{"time":7.4178000000000015,"lane":0},{"time":7.4178000000000015,"lane":0},{"time":7.7677000000000005,"lane":3},{"time":7.7677000000000005,"lane":3},{"time":8.0009,"lane":0},{"time":8.0009,"lane":0},{"time":8.134300000000001,"lane":3},{"time":8.134300000000001,"lane":3},{"time":8.2177,"lane":0},{"time":8.2177,"lane":0},{"time":9.017800000000001,"lane":3},{"time":9.017800000000001,"lane":3},{"time":9.017800000000001,"lane":0},{"time":9.017800000000001,"lane":0},{"time":9.6846,"lane":3},{"time":9.6846,"lane":3},{"time":9.7179,"lane":0},{"time":9.7179,"lane":0},{"time":11.1182,"lane":3},{"time":11.1182,"lane":3},{"time":11.4515,"lane":2},{"time":11.4515,"lane":2},{"time":11.851700000000001,"lane":0},{"time":11.851700000000001,"lane":0},{"time":12.235,"lane":3},{"time":12.235,"lane":3},{"time":12.635,"lane":3},{"time":12.635,"lane":3},{"time":12.635,"lane":0},{"time":12.635,"lane":0},{"time":13.6356,"lane":0},{"time":13.6356,"lane":0},{"time":13.751700000000001,"lane":1},{"time":13.751700000000001,"lane":1},{"time":13.9686,"lane":2},{"time":13.9686,"lane":2},{"time":14.135200000000001,"lane":3},{"time":14.135200000000001,"lane":3},{"time":14.8186,"lane":3},{"time":14.8186,"lane":3},{"time":15.1686,"lane":1},{"time":15.1686,"lane":1},{"time":15.4358,"lane":2},{"time":15.4358,"lane":2},{"time":15.6186,"lane":0},{"time":15.6186,"lane":0},{"time":16.285899999999998,"lane":0},{"time":16.285899999999998,"lane":0},{"time":16.6526,"lane":0},{"time":16.6526,"lane":0},{"time":16.8023,"lane":2},{"time":16.8023,"lane":2},{"time":16.9855,"lane":1},{"time":16.9855,"lane":1},{"time":17.1188,"lane":3},{"time":17.1188,"lane":3},{"time":17.652699999999996,"lane":3},{"time":17.652699999999996,"lane":3},{"time":17.8192,"lane":2},{"time":17.8192,"lane":2},{"time":18.3191,"lane":1},{"time":18.3191,"lane":1},{"time":18.452699999999997,"lane":0},{"time":18.452699999999997,"lane":0},{"time":19.2195,"lane":0},{"time":19.2195,"lane":0},{"time":19.269299999999998,"lane":3},{"time":19.269299999999998,"lane":3},{"time":19.452899999999996,"lane":0},{"time":19.452899999999996,"lane":0},{"time":19.469199999999997,"lane":3},{"time":19.469199999999997,"lane":3},{"time":19.652399999999997,"lane":0},{"time":19.652399999999997,"lane":0},{"time":19.6695,"lane":3},{"time":19.6695,"lane":3},{"time":19.9363,"lane":3},{"time":19.9363,"lane":3},{"time":19.9363,"lane":0},{"time":19.9363,"lane":0},{"time":20.519399999999997,"lane":3},{"time":20.519399999999997,"lane":3},{"time":20.703,"lane":2},{"time":20.703,"lane":2},{"time":20.8694,"lane":0},{"time":20.8694,"lane":0},{"time":21.3861,"lane":3},{"time":21.3861,"lane":3},{"time":21.536399999999997,"lane":0},{"time":21.536399999999997,"lane":0},{"time":22.6696,"lane":0},{"time":22.6696,"lane":0},{"time":23.0034,"lane":2},{"time":23.0034,"lane":2},{"time":23.336299999999998,"lane":3},{"time":23.336299999999998,"lane":3},{"time":23.769899999999996,"lane":1},{"time":23.769899999999996,"lane":1},{"time":24.103399999999997,"lane":2},{"time":24.103399999999997,"lane":2},{"time":24.4365,"lane":0},{"time":24.4365,"lane":0},{"time":25.487,"lane":3},{"time":25.487,"lane":3},{"time":25.670099999999998,"lane":0},{"time":25.670099999999998,"lane":0},{"time":25.87,"lane":3},{"time":25.87,"lane":3},{"time":25.970299999999998,"lane":0},{"time":25.970299999999998,"lane":0},{"time":26.720299999999998,"lane":3},{"time":26.720299999999998,"lane":3},{"time":26.720299999999998,"lane":0},{"time":26.720299999999998,"lane":0},{"time":27.1705,"lane":0},{"time":27.1705,"lane":0},{"time":27.3204,"lane":2},{"time":27.3204,"lane":2},{"time":27.453799999999998,"lane":0},{"time":27.453799999999998,"lane":0},{"time":28.120399999999997,"lane":3},{"time":28.120399999999997,"lane":3},{"time":28.604,"lane":0},{"time":28.604,"lane":0},{"time":28.7205,"lane":3},{"time":28.7205,"lane":3},{"time":28.920399999999997,"lane":0},{"time":28.920399999999997,"lane":0},{"time":29.420399999999997,"lane":0},{"time":29.420399999999997,"lane":0},{"time":29.5871,"lane":2},{"time":29.5871,"lane":2},{"time":29.9038,"lane":1},{"time":29.9038,"lane":1},{"time":30.3205,"lane":3},{"time":30.3205,"lane":3},{"time":30.470599999999997,"lane":2},{"time":30.470599999999997,"lane":2},{"time":30.6541,"lane":1},{"time":30.6541,"lane":1},{"time":31.287799999999997,"lane":0},{"time":31.287799999999997,"lane":0},{"time":31.4206,"lane":3},{"time":31.4206,"lane":3},{"time":31.620699999999996,"lane":0},{"time":31.620699999999996,"lane":0},{"time":31.770699999999998,"lane":3},{"time":31.770699999999998,"lane":3},{"time":31.937299999999997,"lane":0},{"time":31.937299999999997,"lane":0},{"time":32.120799999999996,"lane":3},{"time":32.120799999999996,"lane":3},{"time":32.287299999999995,"lane":0},{"time":32.287299999999995,"lane":0},{"time":32.4879,"lane":2},{"time":32.4879,"lane":2},{"time":32.6545,"lane":0},{"time":32.6545,"lane":0},{"time":32.8208,"lane":2},{"time":32.8208,"lane":2},{"time":32.937599999999996,"lane":0},{"time":32.937599999999996,"lane":0},{"time":33.138,"lane":3},{"time":33.138,"lane":3},{"time":33.2714,"lane":2},{"time":33.2714,"lane":2},{"time":33.504599999999996,"lane":3},{"time":33.504599999999996,"lane":3},{"time":33.6875,"lane":2},{"time":33.6875,"lane":2},{"time":33.954699999999995,"lane":0},{"time":33.954699999999995,"lane":0},{"time":34.121,"lane":2},{"time":34.121,"lane":2},{"time":34.2714,"lane":0},{"time":34.2714,"lane":0},{"time":34.4711,"lane":2},{"time":34.4711,"lane":2},{"time":34.520900000000005,"lane":0},{"time":34.520900000000005,"lane":0},{"time":34.73779999999999,"lane":3},{"time":34.73779999999999,"lane":3},{"time":34.854299999999995,"lane":2},{"time":34.854299999999995,"lane":2},{"time":35.1376,"lane":3},{"time":35.1376,"lane":3},{"time":35.288199999999996,"lane":2},{"time":35.288199999999996,"lane":2},{"time":35.5211,"lane":0},{"time":35.5211,"lane":0},{"time":35.754599999999996,"lane":2},{"time":35.754599999999996,"lane":2},{"time":36.0049,"lane":3},{"time":36.0049,"lane":3},{"time":36.1382,"lane":2},{"time":36.1382,"lane":2},{"time":36.3046,"lane":0},{"time":36.3046,"lane":0},{"time":36.438199999999995,"lane":1},{"time":36.438199999999995,"lane":1},{"time":36.5549,"lane":3},{"time":36.5549,"lane":3},{"time":36.7217,"lane":2},{"time":36.7217,"lane":2},{"time":36.8881,"lane":0},{"time":36.8881,"lane":0},{"time":37.288599999999995,"lane":0},{"time":37.288599999999995,"lane":0},{"time":37.521699999999996,"lane":0},{"time":37.521699999999996,"lane":0},{"time":37.7214,"lane":0},{"time":37.7214,"lane":0},{"time":37.855199999999996,"lane":3},{"time":37.855199999999996,"lane":3},{"time":38.071400000000004,"lane":3},{"time":38.071400000000004,"lane":3},{"time":38.255199999999995,"lane":3},{"time":38.255199999999995,"lane":3},{"time":38.3885,"lane":0},{"time":38.3885,"lane":0},{"time":38.5715,"lane":3},{"time":38.5715,"lane":3},{"time":38.7716,"lane":3},{"time":38.7716,"lane":3},{"time":38.8384,"lane":0},{"time":38.8384,"lane":0},{"time":39.055299999999995,"lane":3},{"time":39.055299999999995,"lane":3},{"time":39.2215,"lane":0},{"time":39.2215,"lane":0},{"time":39.4387,"lane":3},{"time":39.4387,"lane":3},{"time":39.605,"lane":2},{"time":39.605,"lane":2},{"time":39.7884,"lane":0},{"time":39.7884,"lane":0},{"time":39.9555,"lane":1},{"time":39.9555,"lane":1},{"time":40.0554,"lane":3},{"time":40.0554,"lane":3},{"time":40.2389,"lane":2},{"time":40.2389,"lane":2},{"time":40.3551,"lane":0},{"time":40.3551,"lane":0},{"time":40.4891,"lane":1},{"time":40.4891,"lane":1},{"time":40.6055,"lane":3},{"time":40.6055,"lane":3},{"time":40.7386,"lane":2},{"time":40.7386,"lane":2},{"time":40.8555,"lane":0},{"time":40.8555,"lane":0},{"time":41.0051,"lane":1},{"time":41.0051,"lane":1},{"time":41.105599999999995,"lane":3},{"time":41.105599999999995,"lane":3},{"time":41.221799999999995,"lane":2},{"time":41.221799999999995,"lane":2},{"time":41.321799999999996,"lane":0},{"time":41.321799999999996,"lane":0},{"time":41.505199999999995,"lane":1},{"time":41.505199999999995,"lane":1},{"time":41.5891,"lane":3},{"time":41.5891,"lane":3},{"time":41.7219,"lane":2},{"time":41.7219,"lane":2},{"time":41.8056,"lane":0},{"time":41.8056,"lane":0},{"time":42.005199999999995,"lane":1},{"time":42.005199999999995,"lane":1},{"time":42.2557,"lane":3},{"time":42.2557,"lane":3},{"time":42.5886,"lane":0},{"time":42.5886,"lane":0},{"time":42.7221,"lane":3},{"time":42.7221,"lane":3},{"time":42.8557,"lane":0},{"time":42.8557,"lane":0},{"time":43.038799999999995,"lane":3},{"time":43.038799999999995,"lane":3},{"time":43.1387,"lane":0},{"time":43.1387,"lane":0},{"time":43.3058,"lane":3},{"time":43.3058,"lane":3},{"time":43.4221,"lane":0},{"time":43.4221,"lane":0},{"time":43.6721,"lane":3},{"time":43.6721,"lane":3},{"time":43.688900000000004,"lane":0},{"time":43.688900000000004,"lane":0},{"time":44.205799999999996,"lane":3},{"time":44.205799999999996,"lane":3},{"time":44.356,"lane":2},{"time":44.356,"lane":2},{"time":44.539,"lane":0},{"time":44.539,"lane":0},{"time":44.772299999999994,"lane":0},{"time":44.772299999999994,"lane":0},{"time":44.9723,"lane":0},{"time":44.9723,"lane":0},{"time":45.105599999999995,"lane":2},{"time":45.105599999999995,"lane":2},{"time":45.272400000000005,"lane":0},{"time":45.272400000000005,"lane":0},{"time":45.5062,"lane":0},{"time":45.5062,"lane":0},{"time":45.6724,"lane":3},{"time":45.6724,"lane":3},{"time":45.8725,"lane":3},{"time":45.8725,"lane":3},{"time":46.0395,"lane":3},{"time":46.0395,"lane":3},{"time":46.23929999999999,"lane":2},{"time":46.23929999999999,"lane":2},{"time":46.4059,"lane":0},{"time":46.4059,"lane":0},{"time":46.6559,"lane":0},{"time":46.6559,"lane":0},{"time":47.1898,"lane":3},{"time":47.1898,"lane":3},{"time":47.372699999999995,"lane":2},{"time":47.372699999999995,"lane":2},{"time":47.556,"lane":0},{"time":47.556,"lane":0},{"time":47.7226,"lane":1},{"time":47.7226,"lane":1},{"time":47.8894,"lane":3},{"time":47.8894,"lane":3},{"time":48.056400000000004,"lane":2},{"time":48.056400000000004,"lane":2},{"time":48.239799999999995,"lane":0},{"time":48.239799999999995,"lane":0},{"time":48.372699999999995,"lane":1},{"time":48.372699999999995,"lane":1},{"time":48.4897,"lane":3},{"time":48.4897,"lane":3},{"time":48.6229,"lane":2},{"time":48.6229,"lane":2},{"time":48.7728,"lane":0},{"time":48.7728,"lane":0},{"time":48.922799999999995,"lane":1},{"time":48.922799999999995,"lane":1},{"time":49.2229,"lane":3},{"time":49.2229,"lane":3},{"time":49.4062,"lane":3},{"time":49.4062,"lane":3},{"time":49.5896,"lane":3},{"time":49.5896,"lane":3},{"time":49.656400000000005,"lane":0},{"time":49.656400000000005,"lane":0},{"time":50.2063,"lane":0},{"time":50.2063,"lane":0},{"time":50.373,"lane":0},{"time":50.373,"lane":0},{"time":50.5064,"lane":0},{"time":50.5064,"lane":0},{"time":50.6902,"lane":0},{"time":50.6902,"lane":0},{"time":50.823,"lane":0},{"time":50.823,"lane":0},{"time":50.990199999999994,"lane":0},{"time":50.990199999999994,"lane":0},{"time":51.156400000000005,"lane":0},{"time":51.156400000000005,"lane":0},{"time":51.189699999999995,"lane":3},{"time":51.189699999999995,"lane":3},{"time":51.3731,"lane":3},{"time":51.3731,"lane":3},{"time":51.540299999999995,"lane":3},{"time":51.540299999999995,"lane":3},{"time":51.7065,"lane":3},{"time":51.7065,"lane":3},{"time":51.773199999999996,"lane":0},{"time":51.773199999999996,"lane":0},{"time":51.9399,"lane":0},{"time":51.9399,"lane":0},{"time":52.1069,"lane":0},{"time":52.1069,"lane":0},{"time":52.19,"lane":3},{"time":52.19,"lane":3},{"time":52.37329999999999,"lane":0},{"time":52.37329999999999,"lane":0},{"time":52.5565,"lane":3},{"time":52.5565,"lane":3},{"time":53.107,"lane":3},{"time":53.107,"lane":3},{"time":53.2406,"lane":2},{"time":53.2406,"lane":2},{"time":53.390299999999996,"lane":0},{"time":53.390299999999996,"lane":0},{"time":53.5234,"lane":1},{"time":53.5234,"lane":1},{"time":53.623400000000004,"lane":3},{"time":53.623400000000004,"lane":3},{"time":53.757400000000004,"lane":2},{"time":53.757400000000004,"lane":2},{"time":53.906699999999994,"lane":0},{"time":53.906699999999994,"lane":0},{"time":54.0235,"lane":1},{"time":54.0235,"lane":1},{"time":54.140299999999996,"lane":3},{"time":54.140299999999996,"lane":3},{"time":54.2572,"lane":2},{"time":54.2572,"lane":2},{"time":54.35679999999999,"lane":0},{"time":54.35679999999999,"lane":0},{"time":54.5235,"lane":1},{"time":54.5235,"lane":1},{"time":54.6072,"lane":3},{"time":54.6072,"lane":3},{"time":54.7569,"lane":2},{"time":54.7569,"lane":2},{"time":54.823699999999995,"lane":0},{"time":54.823699999999995,"lane":0},{"time":54.9739,"lane":1},{"time":54.9739,"lane":1},{"time":55.040299999999995,"lane":3},{"time":55.040299999999995,"lane":3},{"time":55.2074,"lane":2},{"time":55.2074,"lane":2},{"time":55.290699999999994,"lane":0},{"time":55.290699999999994,"lane":0},{"time":55.40729999999999,"lane":1},{"time":55.40729999999999,"lane":1},{"time":55.540699999999994,"lane":3},{"time":55.540699999999994,"lane":3},{"time":55.6408,"lane":2},{"time":55.6408,"lane":2},{"time":55.8909,"lane":2},{"time":55.8909,"lane":2},{"time":56.0237,"lane":2},{"time":56.0237,"lane":2},{"time":56.1737,"lane":2},{"time":56.1737,"lane":2},{"time":56.290699999999994,"lane":0},{"time":56.290699999999994,"lane":0},{"time":56.4575,"lane":0},{"time":56.4575,"lane":0},{"time":56.623799999999996,"lane":0},{"time":56.623799999999996,"lane":0},{"time":56.7409,"lane":3},{"time":56.7409,"lane":3},{"time":56.9407,"lane":3},{"time":56.9407,"lane":3},{"time":57.0738,"lane":3},{"time":57.0738,"lane":3},{"time":57.2075,"lane":3},{"time":57.2075,"lane":3},{"time":57.4405,"lane":2},{"time":57.4405,"lane":2},{"time":57.690799999999996,"lane":2},{"time":57.690799999999996,"lane":2},{"time":57.8406,"lane":2},{"time":57.8406,"lane":2},{"time":58.0076,"lane":2},{"time":58.0076,"lane":2},{"time":58.174099999999996,"lane":0},{"time":58.174099999999996,"lane":0},{"time":58.340799999999994,"lane":0},{"time":58.340799999999994,"lane":0},{"time":58.5242,"lane":0},{"time":58.5242,"lane":0},{"time":58.674099999999996,"lane":0},{"time":58.674099999999996,"lane":0},{"time":58.8073,"lane":3},{"time":58.8073,"lane":3},{"time":59.0739,"lane":3},{"time":59.0739,"lane":3},{"time":59.2239,"lane":3},{"time":59.2239,"lane":3},{"time":59.507799999999996,"lane":3},{"time":59.507799999999996,"lane":3},{"time":59.724199999999996,"lane":3},{"time":59.724199999999996,"lane":3},{"time":59.9077,"lane":1},{"time":59.9077,"lane":1},{"time":60.058,"lane":1},{"time":60.058,"lane":1},{"time":60.2076,"lane":1},{"time":60.2076,"lane":1},{"time":60.3743,"lane":1},{"time":60.3743,"lane":1},{"time":60.6742,"lane":2},{"time":60.6742,"lane":2},{"time":61.0411,"lane":2},{"time":61.0411,"lane":2},{"time":61.2743,"lane":0},{"time":61.2743,"lane":0},{"time":61.457699999999996,"lane":0},{"time":61.457699999999996,"lane":0},{"time":61.6748,"lane":3},{"time":61.6748,"lane":3},{"time":61.8412,"lane":3},{"time":61.8412,"lane":3},{"time":62.2244,"lane":3},{"time":62.2244,"lane":3},{"time":62.3745,"lane":3},{"time":62.3745,"lane":3},{"time":62.608,"lane":3},{"time":62.608,"lane":3},{"time":62.974599999999995,"lane":3},{"time":62.974599999999995,"lane":3},{"time":62.974599999999995,"lane":0},{"time":62.974599999999995,"lane":0},{"time":64.1252,"lane":0},{"time":64.1252,"lane":0},{"time":64.4748,"lane":3},{"time":64.4748,"lane":3},{"time":64.4748,"lane":0},{"time":64.4748,"lane":0},{"time":65.90870000000001,"lane":3},{"time":65.90870000000001,"lane":3},{"time":65.925,"lane":0},{"time":65.925,"lane":0},{"time":67.29220000000001,"lane":3},{"time":67.29220000000001,"lane":3},{"time":67.3085,"lane":0},{"time":67.3085,"lane":0},{"time":67.7088,"lane":3},{"time":67.7088,"lane":3},{"time":67.7088,"lane":0},{"time":67.7088,"lane":0},{"time":68.0922,"lane":3},{"time":68.0922,"lane":3},{"time":68.0922,"lane":0},{"time":68.0922,"lane":0},{"time":68.4758,"lane":3},{"time":68.4758,"lane":3},{"time":68.4758,"lane":0},{"time":68.4758,"lane":0},{"time":68.842,"lane":2},{"time":68.842,"lane":2},{"time":69.6924,"lane":0},{"time":69.6924,"lane":0},{"time":70.559,"lane":3},{"time":70.559,"lane":3},{"time":70.9257,"lane":2},{"time":70.9257,"lane":2},{"time":71.27560000000001,"lane":0},{"time":71.27560000000001,"lane":0},{"time":71.85940000000001,"lane":3},{"time":71.85940000000001,"lane":3},{"time":72.2425,"lane":0},{"time":72.2425,"lane":0},{"time":72.5926,"lane":3},{"time":72.5926,"lane":3},{"time":72.99260000000001,"lane":0},{"time":72.99260000000001,"lane":0},{"time":73.3259,"lane":2},{"time":73.3259,"lane":2},{"time":74.2592,"lane":3},{"time":74.2592,"lane":3},{"time":74.4093,"lane":2},{"time":74.4093,"lane":2},{"time":74.65970000000002,"lane":1},{"time":74.65970000000002,"lane":1},{"time":75.39280000000001,"lane":0},{"time":75.39280000000001,"lane":0},{"time":75.9762,"lane":2},{"time":75.9762,"lane":2},{"time":76.1601,"lane":1},{"time":76.1601,"lane":1},{"time":76.4268,"lane":3},{"time":76.4268,"lane":3},{"time":77.0601,"lane":2},{"time":77.0601,"lane":2},{"time":77.44340000000001,"lane":0},{"time":77.44340000000001,"lane":0},{"time":77.6101,"lane":3},{"time":77.6101,"lane":3},{"time":77.8097,"lane":2},{"time":77.8097,"lane":2},{"time":78.2933,"lane":0},{"time":78.2933,"lane":0},{"time":78.4265,"lane":1},{"time":78.4265,"lane":1},{"time":78.56020000000001,"lane":3},{"time":78.56020000000001,"lane":3},{"time":78.7265,"lane":2},{"time":78.7265,"lane":2},{"time":78.927,"lane":0},{"time":78.927,"lane":0},{"time":79.29320000000001,"lane":3},{"time":79.29320000000001,"lane":3},{"time":79.30990000000001,"lane":0},{"time":79.30990000000001,"lane":0},{"time":80.0434,"lane":3},{"time":80.0434,"lane":3},{"time":80.24380000000001,"lane":2},{"time":80.24380000000001,"lane":2},{"time":80.4603,"lane":0},{"time":80.4603,"lane":0},{"time":80.677,"lane":0},{"time":80.677,"lane":0},{"time":81.2104,"lane":0},{"time":81.2104,"lane":0},{"time":81.8773,"lane":0},{"time":81.8773,"lane":0},{"time":82.56060000000001,"lane":0},{"time":82.56060000000001,"lane":0},{"time":82.89410000000001,"lane":0},{"time":82.89410000000001,"lane":0},{"time":83.227,"lane":3},{"time":83.227,"lane":3},{"time":83.66080000000001,"lane":3},{"time":83.66080000000001,"lane":3},{"time":83.99390000000001,"lane":2},{"time":83.99390000000001,"lane":2},{"time":84.394,"lane":0},{"time":84.394,"lane":0},{"time":84.794,"lane":3},{"time":84.794,"lane":3},{"time":85.12720000000002,"lane":2},{"time":85.12720000000002,"lane":2},{"time":85.99440000000001,"lane":0},{"time":85.99440000000001,"lane":0},{"time":86.4774,"lane":1},{"time":86.4774,"lane":1},{"time":86.6607,"lane":2},{"time":86.6607,"lane":2},{"time":86.7776,"lane":3},{"time":86.7776,"lane":3},{"time":87.4779,"lane":3},{"time":87.4779,"lane":3},{"time":87.99470000000001,"lane":2},{"time":87.99470000000001,"lane":2},{"time":88.1615,"lane":1},{"time":88.1615,"lane":1},{"time":88.7445,"lane":0},{"time":88.7445,"lane":0},{"time":89.2445,"lane":0},{"time":89.2445,"lane":0},{"time":89.42790000000001,"lane":1},{"time":89.42790000000001,"lane":1},{"time":89.7278,"lane":2},{"time":89.7278,"lane":2},{"time":90.19470000000001,"lane":3},{"time":90.19470000000001,"lane":3},{"time":90.39470000000001,"lane":2},{"time":90.39470000000001,"lane":2},{"time":91.04490000000001,"lane":0},{"time":91.04490000000001,"lane":0},{"time":91.21170000000001,"lane":3},{"time":91.21170000000001,"lane":3},{"time":91.9953,"lane":3},{"time":91.9953,"lane":3},{"time":92.2118,"lane":0},{"time":92.2118,"lane":0},{"time":92.395,"lane":3},{"time":92.395,"lane":3},{"time":92.662,"lane":3},{"time":92.662,"lane":3},{"time":93.24490000000002,"lane":3},{"time":93.24490000000002,"lane":3},{"time":93.4287,"lane":0},{"time":93.4287,"lane":0},{"time":93.6119,"lane":3},{"time":93.6119,"lane":3},{"time":94.0455,"lane":3},{"time":94.0455,"lane":3},{"time":94.8289,"lane":3},{"time":94.8289,"lane":3},{"time":95.22870000000002,"lane":2},{"time":95.22870000000002,"lane":2},{"time":95.4123,"lane":0},{"time":95.4123,"lane":0},{"time":95.5955,"lane":3},{"time":95.5955,"lane":3},{"time":96.07870000000001,"lane":2},{"time":96.07870000000001,"lane":2},{"time":96.19570000000002,"lane":0},{"time":96.19570000000002,"lane":0},{"time":96.3626,"lane":3},{"time":96.3626,"lane":3},{"time":96.7955,"lane":2},{"time":96.7955,"lane":2},{"time":96.92880000000001,"lane":0},{"time":96.92880000000001,"lane":0},{"time":97.0788,"lane":3},{"time":97.0788,"lane":3},{"time":98.12910000000001,"lane":3},{"time":98.12910000000001,"lane":3},{"time":98.2791,"lane":3},{"time":98.2791,"lane":3},{"time":98.4959,"lane":0},{"time":98.4959,"lane":0},{"time":98.5123,"lane":3},{"time":98.5123,"lane":3}
            


        ]

        // Array dinámico para almacenar las flechas en vuelo
        this.activeNotes = []; ///esto se utiliza para que cuando las notas ya completen su recorrido sea destrudas
    }

    preload() {
        // Carga de tus assets locales de prueba
        this.load.audio('track', 'img/betoven.mp3');
        this.load.image('arrow_base', 'img/flecha.png');
        this.load.image('receptor_base', 'img/arrow.png');
    }

    create() {
        this.scorep = 0;
        this.scoreLabel = this.add.text(10,10,"Puntuacion:0",{fontSize:'24px', fill:"#ffff"});
        // 1. DIBUJAR LOS RECEPTORES ESTÁTICOS
        this.receptors = [];    //basiamente las cajas verdes que estan en la parte superior de la pantalla,esacanc esto define que si las flechas son apreta sobre ese area se aicerta el golpe o no
        
        // SOLUCIÓN: Rellenamos el array de rotaciones para cada carril (0, 1, 2, 3)
        const rotations = [270, 180, 0, 90];   //rotaciones de las flechas

        this.LANE_X.forEach((x, index) => {
            let rc = this.add.image(x, this.RECEPTOR_Y, 'receptor_base');
            rc.setAngle(rotations[index]);
            rc.setScale(1.5); 
            this.receptors.push(rc);
        });

        // 2. CAPTURAR ENTRADAS DEL TECLADO
        this.inputKeys = this.input.keyboard.addKeys('LEFT,DOWN,UP,RIGHT');

        this.input.keyboard.on('keydown', (event) => {
            this.checkHit(event.code);
        });

        










        // 3. INICIALIZAR EL AUDIO Y EL RELOJ
        // Agregamos un try/catch para evitar crasheos si el mp3 no se encuentra todavía
        try {
            this.songAudio = this.sound.add('track');
            this.songAudio.play();

              /* this.songAudio.on('complete', ()=>{
        this.showRango()
     });*/

        } catch (e) {
            console.warn("No se pudo reproducir el audio. Verifica la ruta del archivo.");
        }
        
        this.songStartTime = this.time.now;


        this.input.keyboard.on('keydown',(event) =>{
            if (event.code === "KeyE"){
                console.log(JSON.stringify(this.mapa));
            } else{
                this.checkHit(event.code);
            }
        });

        
         


    }

    update(time, delta) {
        let currentSongTime = (this.time.now - this.songStartTime) / 1000;

        // 1. FLUJO DE GENERACIÓN (SPAWN)
        // Corregido el acceso condicional para comprobar que beatmap[0] sea válido
        while (this.beatmap.length > 0 && this.beatmap[0] && (this.beatmap[0].time - currentSongTime < 2.0)) {
            let nextNote = this.beatmap.shift();
            this.spawnArrow(nextNote);
        }

        // 2. MATEMÁTICA DE MOVIMIENTO
        for (let i = this.activeNotes.length - 1; i >= 0; i--) {
            let arrow = this.activeNotes[i];

            // Aplicamos la fórmula cinemática
            arrow.y = this.RECEPTOR_Y + ((arrow.targetTime - currentSongTime) * this.SCROLL_SPEED);

            // CONTROL DE MEMORIA AUTOMÁTICO
            if (arrow.y < this.RECEPTOR_Y - 100) {
                this.handleMiss(i);
            }
        }
    }

    spawnArrow(noteData) {
        let arrowSprite = this.add.image(this.LANE_X[noteData.lane], this.SPAWN_Y, 'arrow_base');

       
        const rotations = [270, 180, 0, 90];
        arrowSprite.setAngle(rotations[noteData.lane]);
        arrowSprite.setScale(0.2); 

        arrowSprite.targetTime = noteData.time;
        arrowSprite.lane = noteData.lane;

        this.activeNotes.push(arrowSprite);
    }
//MECACINA SI AL APRETAR COINCIDE O NO COMPROBACION,EVALUACION 
    checkHit(code) {
        let cleanKey = code.replace('Arrow', '').replace('Key', '').toUpperCase();
        
        if (cleanKey === 'LEFT');
        if (cleanKey === 'DOWN');
        if (cleanKey === 'UP');
        if (cleanKey === 'RIGTH'); 

        let laneIndex = this.KEYS.indexOf(cleanKey);
        if (laneIndex === -1) return; 

        let currentSongTime = (this.time.now - this.songStartTime) / 1000;
        let targetIndex = this.activeNotes.findIndex(arrow => arrow.lane === laneIndex);
        this.mapa.push({ time: currentSongTime, lane: laneIndex });

        if (targetIndex !== -1) {
            let closestArrow = this.activeNotes[targetIndex];
            let timeDifference = Math.abs(currentSongTime - closestArrow.targetTime);

            if (timeDifference <= 0.6) {
                this.registerHit(targetIndex, 'PERFECTO', 100);
            } else if (timeDifference <= 0.13) {
                this.registerHit(targetIndex, 'BIEN', 50);
            } else if (timeDifference <= 0.20) {
                this.registerHit(targetIndex, 'MAL', 20);
            }

            this.scorep += 15;
            this.scoreLabel.text = "score: " + this.scorep;
        }   
    }//fin de update



 /* showRango(){
            if(this.scorep >= 14300){
                this.add.text(250,300,"RANGO S | PERFECTO ", {fontSize:"32PX",fill:"#ff0055"});
            
            }else if (this.scorep >=10000){ //paremetros /condicion
                this.add.text(250,300,"RANGO A | EXCELENTE",{fontSize:"32px",fill:"#0800ff"}); //consecuencia
            }else if(this.scorep >= 5000){
                this.add.text(250,300,"RANFO B | BIEN",{fontSize:"32px",fill:"#f5e00f"});
            }else{
                this.add.text(250,300, "RANGO F | MAL :( ",{fontSize:"32px",fill:"#b31992"});
            }

        }
            */



//MUESTRA POR CONSOLA SI ACERTASTE LA FLEHCA REGISTRO
    registerHit(index, rating, pointsToAward) {
        console.log(`%c ${rating}`, 'color: #f800f8;');
        this.score += pointsToAward;

        console.log(`${pointsToAward}`)
        
        this.activeNotes[index].destroy();
        this.activeNotes.splice(index, 1);
    }
//MUESTRA POR CONSOLA SI ERRASTE
    handleMiss(index) {
        console.log('%c ERRASTE','color: #ff0000;');
        
        this.activeNotes[index].destroy();
        this.activeNotes.splice(index, 1);
    }








}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#111111',
    scene: [ritmo],
    parent: 'game-container',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};

const game = new Phaser.Game(config);
//CONFIG DEL JUEGO 

//codigo que no se que paso seguro en checkhit() y listener de teclas 

/*
28/7/2026
que contiene este archivo:
esqueleto de juego base (gameplay)
puntuacion,feedback de puntacion
beatmap generator
personaje interactive a base de click del jugador
garbage colector
*/

class Scene2 extends Phaser.Scene {
    constructor() { //constructor
        super({ key: "Scene2" });
        
        // Variables de configuración
        this.receptor_y = 55;
        this.spawner_y = 550;
        this.arrowV = 700; // Velocidad de las flechas

        this.mapa = [
        ]; 
        //carriles 0,1,2,3 su index
        this.nacen_ejeX =[450, 550, 650, 750];
        
        // El orden debe coincidir
    //teclas
        this.teclasMap = ['LEFT', 'DOWN', 'UP', 'RIGHT'];

        // Estado interno del juego 
        this.audio = null;
        this.audioEmpieza = 0;
        this.score = 0;

        this.beatmap = [  

            {"time":10.8575,"carril":3},{"time":10.8575,"carril":3},{"time":11.5905,"carril":3},{"time":11.5905,"carril":3},{"time":12.2406,"carril":3},{"time":18.0581,"carril":3},{"time":18.0581,"carril":3},{"time":18.208099999999998,"carril":3},{"time":18.208099999999998,"carril":3},{"time":18.3581,"carril":3},{"time":18.3581,"carril":3},{"time":18.441599999999998,"carril":3}

          ]; 
    
          this.flechasActivas = [];    
    }

    create() {
        this.clicker = this.sound.add("clicker")
        

          /* this.input.keyboard.on("keydown", () => {
            if (this.input.keyboard === this.teclasMap)
                console.log("epojh")
         
          })*/
        
        // Fondo escala
        let bg = this.add.image(this.scale.width / 2, this.scale.height / 2, "bg4scene2");
        let charactherLeft = this.add.image(200,250,"png1").setScale(2.0);
        let charactherRigth = this.add.image(990,250,"png1").setScale(2.0);

        //puntuacion
        this.scoreText = this.add.text(90, 540, "Puntuacion: 0", { fontSize: '27px', fill: "#fffcfc" });

        // Crear los receptores (Flechas aaribas)
       this.receptores = [450,550,650,750];
        const rotacionFlecha =[270, 180, 0, 90];
        
        this.nacen_ejeX.forEach((x, index) => {
            let rc = this.add.image(x, this.receptor_y, 'flcha');
            rc.setAngle(rotacionFlecha[index]);
            rc.setScale(2.0);
            this.receptores.push(rc);
        });

        this.inputTeclas = this.input.keyboard.addKeys('LEFT,DOWN,UP,RIGHT,W,S,A,D,E');
             this.input.keyboard.on('keydown', (event)=>{
                this.checkHit(event.code);
             });

                try {
            this.audio = this.sound.add("cancion");
            this.audio.play();
        } catch (error) {
            console.warn("Fijate si la ruta o la clave del audio en el preload está bien.");
        }   
        this.audioEmpieza = this.time.now; 


        // listener para generar beatmanp
        this.input.keyboard.on('keydown', (event) => {
            if (event.code === "KeyE") {
                console.log(JSON.stringify(this.mapa));
            } else {
                this.checkHit(event.code);
            }
        });

        // Audio con try catch por si no encuentra el path de la cancion oq ue
     
        
     

    }//fin de create 


    /*setMood(){
        Object.values(this.inputTeclas).forEach(config=>{

            config.key.on("down",()=>{
                this.charactherLeft.setTexture(config.texture) 
            }

            */
        

    update(time, delta){
        let tiempoActual_audio = (this.time.now - this.audioEmpieza) / 1000;
        /*delta time
        si tenes dudas fijate que escribiste todo en tu cuaderno en bloc de notas
        ponete a estudiar */
        // Spawn de flechas según el tiempo del beatmap
        while (this.beatmap.length > 0 && this.beatmap[0] && (this.beatmap[0].time - tiempoActual_audio < 2.0 )) {
            let chartSiguiente = this.beatmap.shift();
            this.spawnFlecha(chartSiguiente);
        }

        for (let i = this.flechasActivas.length - 1; i >= 0; i--) {  
        // Movimiento de las flechas (Van desde abajo haciaarribade 
            let flecha = this.flechasActivas[i];

            
            flecha.y = this.spawner_y - ((tiempoActual_audio - flecha.tiempoSpawn) * this.arrowV); //mru

            // Si la flecha se pasa de largo hacia arriba mal 
            if (flecha.y < this.receptor_y - 100) {
                this.handleMiss(i);
            }
        }




    }//fin de create

    spawnFlecha(flechaInfo) {
        let flechaSprite = this.add.image(this.nacen_ejeX[flechaInfo.carril], this.spawner_y, "fleha");

        const rotaciones =[270, 180, 0, 90];
        flechaSprite.setAngle(rotaciones[flechaInfo.carril]);
        flechaSprite.setScale(2.0);

        // Guardamos las propiedades necesarias dentro del sprite
        
        flechaSprite.click = flechaInfo.time;

        flechaSprite.carril = flechaInfo.carril;
        // Guardamos el momento exacto en el que nace para el cálculo del movimiento en el update
        flechaSprite.tiempoSpawn = (this.time.now - this.audioEmpieza) / 1000;

        this.flechasActivas.push(flechaSprite);

        
    }

    checkHit(code) {           
        // Limpiar el prefijo de la tecla de JS
        let cleanKey = code.replace('Arrow', '').replace('Key', '').toUpperCase();
           
 
        

    let indexTecla = this.teclasMap.indexOf(cleanKey);
        if (laneIndex === -1) return; 

        //  aswd índice al rango de carriles 0-3
       

        let tiempoActual_audio = (this.time.now - this.audioEmpieza) / 1000;
        
        // guarda los inputs en un mapa
        this.mapa.push({ time: tiempoActual_audio, carril: laneIndex });

        // Buscar la primera flecha activa que pertenezca a ese carril específico
        let targetIndex = this.flechasActivas.findIndex(flecha => flecha.carril === laneIndex);

        if (targetIndex !== -1) {
            let closestArrow = this.flechasActivas[targetIndex];
            let timeDifference = Math.abs(tiempoActual_audio - closestArrow.click);

            // tolerancia base de tiempo no de cmapo de pixeles
            if (timeDifference <= 0.10) {
                this.registerHit(targetIndex, 'PERFECTO', 100); //argument - expression
                this.clicker.play();
            } else if (timeDifference <= 0.12) {
                this.registerHit(targetIndex, 'BIEN', 50);
            } else if (timeDifference <= 0.20) {
                this.registerHit(targetIndex, 'MAL', 20);
            }
        }   
    }

    registerHit(index, rating, pointsToAward) {
        console.log(`%c ${rating}`, 'color: #f800f8;');
        this.score += pointsToAward;
        this.scoreText.text = "Puntuacion: " + this.score;
        
        // Destruir objeto  scarlo  del array
        this.flechasActivas[index].destroy();
        this.flechasActivas.splice(index, 1);
    }

    handleMiss(index) {
        console.log('%c buu', 'color: #ff0000;');
        
        this.flechasActivas[index].destroy();
        this.flechasActivas.splice(index, 1);
    }

    showRango() {
        // this.score variable real declarada en el constructor

        if (this.score >= 14300) {
            this.add.text(250, 300, "RANGO S | PERFECTO ", { fontSize: "32px", fill: "#ff0055" });
        } else if (this.score >= 10000) {
            this.add.text(250, 300, "RANGO A | EXCELENTE", { fontSize: "32px", fill: "#0800ff" });
        } else if (this.score >= 5000) {
            this.add.text(250, 300, "RANGO B | BIEN", { fontSize: "32px", fill: "#f5e00f" });
        } else {
            this.add.text(250, 300, "RANGO F | MAL ", { fontSize: "32px", fill: "#b31992" });
        }

         

    }



    setMood(){


    }



}//fin constructor

