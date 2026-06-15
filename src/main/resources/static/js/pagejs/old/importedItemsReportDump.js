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
      url: server_url + 'report/getMaterialReportByLast15Days',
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
    { data: 'material_description' },
    { data: 'plant_mnstknorm1' },
    { data: 'plant_mxstknorm1' },
    { data: 'plant_mnstknorm2' },
    { data: 'plant_mxstknorm2' },
    { data: 'plant_curinv_transitpipeorders' },
    { data: 'plant_mnstknorm3' },
    { data: 'plant_mxstknorm3' },
    { data: 'plant_cum_curinv_transitpipeorders' },
    { data: 'inland_mnstknorm1' },
    { data: 'inland_mnstknorm2' },
    { data: 'inland_curinv_transitpipeorders' },
    { data: 'inland_mnstknorm3' },
    { data: 'inland_mxstknorm3' },
    { data: 'plantit_cum_curinv_transitpipeorders' },
    { data: 'icd_mnstknorm1' },
    { data: 'icd_mnstknorm2' },
    { data: 'icd_curinv_transitpipeorders' },
    { data: 'icd_mnstknorm3' },
    { data: 'icd_mxstknorm3' },
    { data: 'plantiticd_cum_curinv_transitpipeorders' },
    { data: 'hs_mnstknorm1' },
    { data: 'hs_mnstknorm2' },
    { data: 'hs_curinv_transitpipeorders' },
    { data: 'hs_mnstknorm3' },
    { data: 'hs_mxstknorm3' },
    { data: 'plantiticdhs_cum_curinv_transitpipeorders' },
    { data: 'opcd_mnstknorm1' },
    { data: 'opcd_mnstknorm2' },
    { data: 'opcd_curinv_transitpipeorders' },
    { data: 'opcd_mnstknorm3' },
    { data: 'opcd_mxstknorm3' },
    { data: 'plantiticdhsopcd_cum_curinv_transitpipeorders' },
    { data: 'plant_suff' },
    { data: 'inland_suff' },
    { data: 'icd_suff' },
    { data: 'hs_suff' },
    { data: 'opcd_suff' },
    { data: 'report_date' }
          ],
        });
      },
      error: function (error) {
        console.log(error);
      }
    })
  }
})