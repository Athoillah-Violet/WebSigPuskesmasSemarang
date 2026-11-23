var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'Thunderforest Cycle',
    'type': 'base',
    source: new ol.source.XYZ({
        url: 'https://tile.thunderforest.com/cycle/{z}/{x}/{y}.png',
        attributions: [new ol.Attribution({html: '&copy; <a href="http://www.opencyclemap.org">OpenCycleMap</a>,&copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors,<a href="http://creativecommons.org/licenses/by-sa/2.0/">CC-BY-SA</a>'})]
    })
})
]
});
var format_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0 = new ol.format.GeoJSON();
var features_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0 = format_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0.readFeatures(json_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0.addFeatures(features_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0);var lyr_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0, 
                style: style_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0,
    title: '[LapakGIS.com]_BATAS_KECAMATAN_AR_EDISI_JULI_2026_<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0_0.png" /> Rendah<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0_1.png" /> Sedang<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0_2.png" /> Tinggi<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0_3.png" /> <br />'
        });

lyr_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0.setVisible(true);
var layersList = [baseLayer,lyr_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0];
lyr_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', '_Kepadatan': '_Kepadatan', '_Puskesmas': '_Puskesmas', '_Fasilitas': '_Fasilitas', });
lyr_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', '_Kepadatan': 'TextEdit', '_Puskesmas': 'TextEdit', '_Fasilitas': 'TextEdit', });
lyr_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0.set('fieldLabels', {'WADMKC': 'inline label', 'WADMKK': 'inline label', 'WADMPR': 'inline label', '_Kepadatan': 'inline label', '_Puskesmas': 'inline label', '_Fasilitas': 'inline label', });
lyr_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});