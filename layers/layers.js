var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Inventarios_Forestal_Car_MoreliaInventariaForestal_1 = new ol.format.GeoJSON();
var features_Inventarios_Forestal_Car_MoreliaInventariaForestal_1 = format_Inventarios_Forestal_Car_MoreliaInventariaForestal_1.readFeatures(json_Inventarios_Forestal_Car_MoreliaInventariaForestal_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Inventarios_Forestal_Car_MoreliaInventariaForestal_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Inventarios_Forestal_Car_MoreliaInventariaForestal_1.addFeatures(features_Inventarios_Forestal_Car_MoreliaInventariaForestal_1);
var lyr_Inventarios_Forestal_Car_MoreliaInventariaForestal_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Inventarios_Forestal_Car_MoreliaInventariaForestal_1, 
                style: style_Inventarios_Forestal_Car_MoreliaInventariaForestal_1,
                popuplayertitle: 'Inventarios_Forestal_Car_Morelia — Inventaria Forestal',
                interactive: true,
    title: 'Inventarios_Forestal_Car_Morelia — Inventaria Forestal<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_0.png" /> 10<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_1.png" /> 10.05<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_2.png" /> 10.5<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_3.png" /> 100.5312<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_4.png" /> 103.6728<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_5.png" /> 106.81439999999999<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_6.png" /> 109.956<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_7.png" /> 11<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_8.png" /> 12<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_9.png" /> 122.5224<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_10.png" /> 13<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_11.png" /> 138.2304<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_12.png" /> 14<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_13.png" /> 14.006<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_14.png" /> 141.37199999999999<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_15.png" /> 144.5136<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_16.png" /> 144.82776<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_17.png" /> 147.6552<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_18.png" /> 15<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_19.png" /> 157.07999999999998<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_20.png" /> 16<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_21.png" /> 16.5<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_22.png" /> 160.2216<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_23.png" /> 163.3632<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_24.png" /> 166.5048<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_25.png" /> 168.0756<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_26.png" /> 17<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_27.png" /> 17.5<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_28.png" /> 171.84552<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_29.png" /> 175.9296<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_30.png" /> 18<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_31.png" /> 185.3544<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_32.png" /> 19<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_33.png" /> 191.6376<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_34.png" /> 194.7792<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_35.png" /> 20<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_36.png" /> 20.2<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_37.png" /> 201.0624<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_38.png" /> 204.204<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_39.png" /> 207.3456<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_40.png" /> 21<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_41.png" /> 210.4872<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_42.png" /> 213.62879999999998<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_43.png" /> 216.7704<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_44.png" /> 219.912<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_45.png" /> 22<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_46.png" /> 22.5<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_47.png" /> 226.1952<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_48.png" /> 23<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_49.png" /> 23.5<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_50.png" /> 235.62<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_51.png" /> 238.7616<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_52.png" /> 24<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_53.png" /> 24.5<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_54.png" /> 24.8<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_55.png" /> 241.9032<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_56.png" /> 243.474<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_57.png" /> 245.0448<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_58.png" /> 25<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_59.png" /> 25.5<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_60.png" /> 26<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_61.png" /> 26.8<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_62.png" /> 260.7528<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_63.png" /> 263.8944<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_64.png" /> 27<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_65.png" /> 27.7<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_66.png" /> 273.3192<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_67.png" /> 28<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_68.png" /> 285.8856<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_69.png" /> 29<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_70.png" /> 30<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_71.png" /> 30.87<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_72.png" /> 301.5936<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_73.png" /> 31<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_74.png" /> 317.3016<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_75.png" /> 32<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_76.png" /> 320.4432<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_77.png" /> 33<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_78.png" /> 339.2928<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_79.png" /> 348.7176<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_80.png" /> 35<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_81.png" /> 36<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_82.png" /> 36.5<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_83.png" /> 361.284<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_84.png" /> 37<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_85.png" /> 37.5<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_86.png" /> 38<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_87.png" /> 389.5584<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_88.png" /> 39<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_89.png" /> 39.47<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_90.png" /> 4.5<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_91.png" /> 40<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_92.png" /> 408.408<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_93.png" /> 41<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_94.png" /> 42<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_95.png" /> 42.63<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_96.png" /> 42.65<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_97.png" /> 43<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_98.png" /> 43.9824<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_99.png" /> 44<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_100.png" /> 45<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_101.png" /> 46<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_102.png" /> 47<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_103.png" /> 47.124<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_104.png" /> 47.74<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_105.png" /> 48<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_106.png" /> 5<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_107.png" /> 50<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_108.png" /> 52<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_109.png" /> 53<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_110.png" /> 54<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_111.png" /> 543.4968<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_112.png" /> 55<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_113.png" /> 59<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_114.png" /> 59.52<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_115.png" /> 6<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_116.png" /> 60<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_117.png" /> 63.02<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_118.png" /> 65<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_119.png" /> 65.9736<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_120.png" /> 68.11<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_121.png" /> 69.1152<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_122.png" /> 7<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_123.png" /> 7.5<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_124.png" /> 70<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_125.png" /> 71<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_126.png" /> 72.2568<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_127.png" /> 75.429816<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_128.png" /> 77<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_129.png" /> 78.53999999999999<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_130.png" /> 8<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_131.png" /> 81.6816<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_132.png" /> 84.8232<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_133.png" /> 87.9648<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_134.png" /> 9<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_135.png" /> 91.1064<br />\
    <img src="styles/legend/Inventarios_Forestal_Car_MoreliaInventariaForestal_1_136.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Inventarios_Forestal_Car_MoreliaInventariaForestal_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Inventarios_Forestal_Car_MoreliaInventariaForestal_1];
lyr_Inventarios_Forestal_Car_MoreliaInventariaForestal_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', 'ESPECIE ': 'ESPECIE ', 'layer': 'layer', 'path': 'path', });
lyr_Inventarios_Forestal_Car_MoreliaInventariaForestal_1.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', 'ESPECIE ': '', 'layer': '', 'path': '', });
lyr_Inventarios_Forestal_Car_MoreliaInventariaForestal_1.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', 'ESPECIE ': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_Inventarios_Forestal_Car_MoreliaInventariaForestal_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});