(function ($) {
    "use strict";
    
    // Dropdown on mouse hover
    $(document).ready(function () {
        function toggleNavbarMethod() {
            if ($(window).width() > 992) {
                $('.navbar .dropdown').on('mouseover', function () {
                    $('.dropdown-toggle', this).trigger('click');
                }).on('mouseout', function () {
                    $('.dropdown-toggle', this).trigger('click').blur();
                });
            } else {
                $('.navbar .dropdown').off('mouseover').off('mouseout');
            }
        }
        toggleNavbarMethod();
        $(window).resize(toggleNavbarMethod);
    });

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });

    // Lightbox Modal for Maps
    $(document).on('click', '.map-img-container', function () {
        var imgSrc = $(this).find('img').attr('src');
        var imgAlt = $(this).find('img').attr('alt') || 'Peta Tematik';
        var imgDesc = $(this).attr('data-desc') || '';
        $('#modalMapImg').attr('src', imgSrc);
        $('#mapModalLabel').text(imgAlt);
        $('#modalMapDesc').text(imgDesc);
        var mapModal = new bootstrap.Modal(document.getElementById('mapModal'));
        mapModal.show();
    });

    // Data 19 Kecamatan Kabupaten Semarang Tahun 2024
    const dataKecamatan = [
        { no: 1, nama: "Getasan", luas: 68.03, penduduk: 54242, kepadatan: 797.32, katKepadatan: "Rendah", puskesmas: 2, rasio: 0.369, katRasio: "Tinggi" },
        { no: 2, nama: "Tengaran", luas: 49.95, penduduk: 74214, kepadatan: 1485.77, katKepadatan: "Sedang", puskesmas: 1, rasio: 0.135, katRasio: "Rendah" },
        { no: 3, nama: "Susukan", luas: 50.31, penduduk: 51565, kepadatan: 1024.95, katKepadatan: "Sedang", puskesmas: 1, rasio: 0.194, katRasio: "Rendah" },
        { no: 4, nama: "Kaliwungu", luas: 31.08, penduduk: 31581, kepadatan: 1016.12, katKepadatan: "Sedang", puskesmas: 1, rasio: 0.317, katRasio: "Tinggi" },
        { no: 5, nama: "Suruh", luas: 66.21, penduduk: 73587, kepadatan: 1111.42, katKepadatan: "Sedang", puskesmas: 2, rasio: 0.272, katRasio: "Sedang" },
        { no: 6, nama: "Pabelan", luas: 51.86, penduduk: 46954, kepadatan: 905.40, katKepadatan: "Rendah", puskesmas: 2, rasio: 0.426, katRasio: "Tinggi" },
        { no: 7, nama: "Tuntang", luas: 61.18, penduduk: 71227, kepadatan: 1164.22, katKepadatan: "Sedang", puskesmas: 2, rasio: 0.281, katRasio: "Sedang" },
        { no: 8, nama: "Banyubiru", luas: 51.85, penduduk: 45351, kepadatan: 874.66, katKepadatan: "Rendah", puskesmas: 1, rasio: 0.221, katRasio: "Sedang" },
        { no: 9, nama: "Jambu", luas: 52.06, penduduk: 41767, kepadatan: 802.29, katKepadatan: "Rendah", puskesmas: 1, rasio: 0.239, katRasio: "Sedang" },
        { no: 10, nama: "Sumowono", luas: 58.86, penduduk: 35298, kepadatan: 599.69, katKepadatan: "Rendah", puskesmas: 1, rasio: 0.283, katRasio: "Sedang" },
        { no: 11, nama: "Ambarawa", luas: 29.79, penduduk: 65096, kepadatan: 2185.16, katKepadatan: "Tinggi", puskesmas: 1, rasio: 0.154, katRasio: "Rendah" },
        { no: 12, nama: "Bandungan", luas: 47.41, penduduk: 60621, kepadatan: 1278.65, katKepadatan: "Sedang", puskesmas: 2, rasio: 0.330, katRasio: "Tinggi" },
        { no: 13, nama: "Bawen", luas: 46.99, penduduk: 61302, kepadatan: 1304.58, katKepadatan: "Sedang", puskesmas: 1, rasio: 0.163, katRasio: "Rendah" },
        { no: 14, nama: "Bringin", luas: 68.19, penduduk: 48081, kepadatan: 705.10, katKepadatan: "Rendah", puskesmas: 1, rasio: 0.208, katRasio: "Sedang" },
        { no: 15, nama: "Bancak", luas: 45.51, penduduk: 25319, kepadatan: 556.34, katKepadatan: "Rendah", puskesmas: 1, rasio: 0.395, katRasio: "Tinggi" },
        { no: 16, nama: "Pringapus", luas: 84.27, penduduk: 59004, kepadatan: 700.18, katKepadatan: "Rendah", puskesmas: 1, rasio: 0.169, katRasio: "Rendah" },
        { no: 17, nama: "Bergas", luas: 45.81, penduduk: 78133, kepadatan: 1705.59, katKepadatan: "Tinggi", puskesmas: 1, rasio: 0.128, katRasio: "Rendah" },
        { no: 18, nama: "Ungaran Barat", luas: 48.79, penduduk: 82815, kepadatan: 1697.38, katKepadatan: "Tinggi", puskesmas: 2, rasio: 0.242, katRasio: "Sedang" },
        { no: 19, nama: "Ungaran Timur", luas: 61.12, penduduk: 83610, kepadatan: 1367.96, katKepadatan: "Sedang", puskesmas: 2, rasio: 0.239, katRasio: "Sedang" }
    ];

    function formatRibuan(num) {
        return num.toLocaleString('id-ID');
    }

    function formatDesimal2(num) {
        return num.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    function formatDesimal3(num) {
        return num.toLocaleString('id-ID', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
    }

    let sortCol = 'kepadatan';
    let sortDir = 'desc';
    let filterKpd = 'all';
    let filterRasio = 'all';

    function renderTable() {
        let items = dataKecamatan.filter(function (it) {
            let matchK = (filterKpd === 'all' || it.katKepadatan === filterKpd);
            let matchR = (filterRasio === 'all' || it.katRasio === filterRasio);
            return matchK && matchR;
        });

        items.sort(function (a, b) {
            let valA = a[sortCol];
            let valB = b[sortCol];
            if (typeof valA === 'string') {
                return sortDir === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
            } else {
                return sortDir === 'asc' ? valA - valB : valB - valA;
            }
        });

        var tbody = $('#tabelKecamatanBody');
        tbody.empty();

        if (items.length === 0) {
            tbody.append('<tr><td colspan="9" class="text-center py-4 text-muted">Tidak ada kecamatan yang sesuai dengan kriteria filter.</td></tr>');
            return;
        }

        items.forEach(function (row, idx) {
            var badgeKpd = row.katKepadatan === 'Tinggi' ? 'badge-kat-tinggi' : (row.katKepadatan === 'Sedang' ? 'badge-kat-sedang' : 'badge-kat-rendah');
            var badgeRasio = row.katRasio === 'Tinggi' ? 'badge-kat-tinggi' : (row.katRasio === 'Sedang' ? 'badge-kat-sedang' : 'badge-kat-rendah');

            var trHtml = '<tr>' +
                '<td class="text-center font-monospace">' + (idx + 1) + '</td>' +
                '<td class="fw-bold text-dark">' + row.nama + '</td>' +
                '<td class="text-end">' + formatDesimal2(row.luas) + '</td>' +
                '<td class="text-end">' + formatRibuan(row.penduduk) + '</td>' +
                '<td class="text-end fw-bold">' + formatDesimal2(row.kepadatan) + '</td>' +
                '<td class="text-center"><span class="' + badgeKpd + '">' + row.katKepadatan + '</span></td>' +
                '<td class="text-center fw-bold">' + row.puskesmas + '</td>' +
                '<td class="text-end fw-bold">' + formatDesimal3(row.rasio) + '</td>' +
                '<td class="text-center"><span class="' + badgeRasio + '">' + row.katRasio + '</span></td>' +
                '</tr>';
            tbody.append(trHtml);
        });

        // Update sort indicator icons
        $('.sortable-th').each(function () {
            var thCol = $(this).data('col');
            var icon = $(this).find('i');
            if (thCol === sortCol) {
                $(this).addClass('sorted');
                icon.removeClass('fa-sort fa-sort-up fa-sort-down')
                    .addClass(sortDir === 'asc' ? 'fa-sort-up' : 'fa-sort-down');
            } else {
                $(this).removeClass('sorted');
                icon.removeClass('fa-sort-up fa-sort-down').addClass('fa-sort');
            }
        });
    }

    function renderBarChart() {
        var sorted = [...dataKecamatan].sort(function (a, b) {
            return b.kepadatan - a.kepadatan;
        });

        var maxKepadatan = sorted[0].kepadatan; // 2185.16
        var container = $('#kepadatanBarChart');
        container.empty();

        sorted.forEach(function (it, idx) {
            var pct = ((it.kepadatan / maxKepadatan) * 100).toFixed(1);
            
            // Warna kategori Jenks sesuai Peta 1:
            // Tinggi = hijau (#2ca25f), Sedang = cokelat (#cea05a), Rendah = biru (#2b83ba)
            var barColor = '#2b83ba';
            var catName = 'Rendah';
            if (it.katKepadatan === 'Tinggi') {
                barColor = '#2ca25f';
                catName = 'Tinggi';
            } else if (it.katKepadatan === 'Sedang') {
                barColor = '#cea05a';
                catName = 'Sedang';
            }

            var barHtml = 
                '<div class="row bar-row">' +
                    '<div class="col-4 col-sm-3 bar-label text-truncate" title="' + it.nama + '">' +
                        '<span class="text-muted small me-1">' + (idx + 1) + '.</span> <strong>' + it.nama + '</strong>' +
                    '</div>' +
                    '<div class="col-8 col-sm-9">' +
                        '<div class="d-flex align-items-center">' +
                            '<div class="bar-track flex-grow-1">' +
                                '<div class="bar-fill" style="width: ' + pct + '%; background-color: ' + barColor + ';" title="' + it.nama + ': ' + formatDesimal2(it.kepadatan) + ' jiwa/km² (' + catName + ')">' +
                                    (pct > 32 ? '<span class="pe-2">' + formatDesimal2(it.kepadatan) + '</span>' : '') +
                                '</div>' +
                            '</div>' +
                            '<div class="bar-val-text ms-2 text-nowrap d-none d-md-block" style="min-width: 140px;">' +
                                (pct <= 32 ? '<span>' + formatDesimal2(it.kepadatan) + ' </span>' : '') +
                                '<span class="badge" style="background-color: ' + barColor + '; font-size: 11px;">' + catName + '</span>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>';
            container.append(barHtml);
        });
    }

    // Document Ready Initializations
    $(document).ready(function () {
        // Table Sorting Header Click
        $(document).on('click', '.sortable-th', function () {
            var col = $(this).data('col');
            if (sortCol === col) {
                sortDir = sortDir === 'asc' ? 'desc' : 'asc';
            } else {
                sortCol = col;
                sortDir = (col === 'nama') ? 'asc' : 'desc';
            }
            renderTable();
        });

        // Table Filtering
        $('#filterKepadatan').on('change', function () {
            filterKpd = $(this).val();
            renderTable();
        });

        $('#filterRasio').on('change', function () {
            filterRasio = $(this).val();
            renderTable();
        });

        $('#btnResetFilter').on('click', function () {
            $('#filterKepadatan').val('all');
            $('#filterRasio').val('all');
            filterKpd = 'all';
            filterRasio = 'all';
            sortCol = 'kepadatan';
            sortDir = 'desc';
            renderTable();
        });

        // Tab switch handler for interactive map resize
        $('button[data-bs-toggle="pill"]').on('shown.bs.tab', function (e) {
            var target = $(e.target).attr('data-bs-target');
            if (target) {
                var iframe = $(target).find('.interactive-map-frame')[0];
                if (iframe && iframe.contentWindow) {
                    try {
                        if (iframe.contentWindow.fitMapToKabupaten) {
                            iframe.contentWindow.fitMapToKabupaten();
                        } else if (iframe.contentWindow.map && iframe.contentWindow.map.updateSize) {
                            iframe.contentWindow.map.updateSize();
                        }
                    } catch (err) {}
                }
            }
        });

        // Toggle Referensi Tambahan (6-20)
        $('#btnToggleReferences').on('click', function () {
            var extras = $('.ref-extra');
            var isHidden = extras.first().hasClass('d-none');
            if (isHidden) {
                extras.removeClass('d-none');
                $(this).html('<i class="fa fa-chevron-up me-2"></i>Tampilkan Lebih Sedikit');
            } else {
                extras.addClass('d-none');
                $(this).html('<i class="fa fa-chevron-down me-2"></i>Lihat Lebih Banyak (20 Referensi)');
            }
        });

        // Event listener saat link rujukan [12] diklik
        $('a[href="#ref-12"]').on('click', function () {
            var extras = $('.ref-extra');
            if (extras.first().hasClass('d-none')) {
                extras.removeClass('d-none');
                $('#btnToggleReferences').html('<i class="fa fa-chevron-up me-2"></i>Tampilkan Lebih Sedikit');
            }
        });

        // Initial Render
        renderTable();
        renderBarChart();
    });

})(jQuery);
