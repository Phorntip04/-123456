var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_datasetplacesofworship12042024_1 = new ol.format.GeoJSON();
var features_datasetplacesofworship12042024_1 = format_datasetplacesofworship12042024_1.readFeatures(json_datasetplacesofworship12042024_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_datasetplacesofworship12042024_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_datasetplacesofworship12042024_1.addFeatures(features_datasetplacesofworship12042024_1);
var lyr_datasetplacesofworship12042024_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_datasetplacesofworship12042024_1, 
                style: style_datasetplacesofworship12042024_1,
                popuplayertitle: 'dataset-places-of-worship-12042024',
                interactive: true,
                title: '<img src="styles/legend/datasetplacesofworship12042024_1.png" /> dataset-places-of-worship-12042024'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_datasetplacesofworship12042024_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_datasetplacesofworship12042024_1];
lyr_datasetplacesofworship12042024_1.set('fieldAliases', {'Title': 'Title', 'Description': 'Description', 'Address1': 'Address1', 'Address2': 'Address2', 'NaceCode': 'NaceCode', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Region': 'Region', 'DccArea': 'DccArea', 'CensusSmallArea': 'CensusSmallArea', 'ElectoralDivision': 'ElectoralDivision', });
lyr_datasetplacesofworship12042024_1.set('fieldImages', {'Title': '', 'Description': '', 'Address1': '', 'Address2': '', 'NaceCode': '', 'Latitude': '', 'Longitude': '', 'Region': '', 'DccArea': '', 'CensusSmallArea': '', 'ElectoralDivision': '', });
lyr_datasetplacesofworship12042024_1.set('fieldLabels', {'Title': 'no label', 'Description': 'no label', 'Address1': 'no label', 'Address2': 'no label', 'NaceCode': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Region': 'no label', 'DccArea': 'no label', 'CensusSmallArea': 'no label', 'ElectoralDivision': 'no label', });
lyr_datasetplacesofworship12042024_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});