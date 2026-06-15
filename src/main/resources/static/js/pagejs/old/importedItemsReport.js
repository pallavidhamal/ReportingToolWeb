$(document).ready(function () {
  $('.loaderwrap').hide();
  $('.spinner').hide();

  // Getting material dropdown list data 
  $.ajax({
    type: 'GET',
    url: server_url + "ImportedItemData/getAllImportedData",
	//url: "http://43.230.200.23:8080/inventoryApi/api/v1/ImportedItemData/getAllImportedData",
    enctype: 'multipart/form-data',
    headers: authHeader,
    processData: false,
    contentType: false,
    data: null,
    success: function (response) {
      $('#materialCodeVal').append(` <option value="All">All</option>`)
      for (i = 0; i < response.payload.length; i++) {
        $('#materialCodeVal').append(` <option value=${response.payload[i].materialCode}>${response.payload[i].materialCode}</option>`)
      }
      $('#materialCodeVal').val('All');
      $('#materialCodeVal').selectize({
			sortField: 'text'
		});
    },
    error: function (error) {
      console.log(error)
    }
  })

  // on submit click get data
  $('#iirSubmit').on('click', function () {
    $('.loaderwrap').show();
    $('.spinner').show();
    //  var reportDt = $('#reportDate').val();
    var materialCodeValue = $('#materialCodeVal').val();
    loadIIRreport(materialCodeValue);
  });

  loadIIRreport("All");

  // Getting iir list data
  function loadIIRreport(materialCodeVal) {
    var iir_form_data = {
      "materialCode": materialCodeVal
    }

    $.post({
      url: server_url + 'RmImportSufficiency/getRmFormattedImportSuffData',
	//url: "http://43.230.200.23:8080/inventoryApi/api/v1/RmImportSufficiency/getRmImportSuffData",
      contentType: "application/json",
      headers: authHeader,
      data: JSON.stringify(iir_form_data),
      success: function (response) {
        // hide loader
        $('.loaderwrap').hide();
        $('.spinner').hide();
        // console.log("r",response);
        var orderTable = $('#iir').DataTable({
          "destroy": true,
          "data": response.payload,
          "dom": 'lBfrtip',
          "buttons": [{
            extend: 'excel',
            filename: 'importedItemsReport',
            title: '',
            text: 'Export to Excel',
            titleAttr: 'Export to Excel',
            /* exportOptions: {columns: ':not(:last-child)'}*/
          }, ],
          columns: [
		    { data: 'mat_code' },
		    { data: 'inventory' },
		    { data: 'uom' },
		    { data: 'plant' },
		    { data: 'plant_it' },
		    { data: 'plant_it_icd' },
		    { data: 'plant_it_icd_hs' },
		    { data: 'plant_it_icd_hs_opcd' }
          ],
        });
      },
      error: function (error) {
        console.log(error);
      }
    })
  }
})