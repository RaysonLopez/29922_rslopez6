/* Main interaction logic for the sample application */
(function () {
	'use strict';

	function handleEnvioForm() {
		var propietarioCheckbox = document.getElementById('entregaPropietario');
		var terceroCheckbox = document.getElementById('entregaTercero');
		var enviarButton = document.getElementById('enviarDatos');
		var confidencialSection = document.getElementById('confidencialSection');

		if (propietarioCheckbox && enviarButton) {
			var toggleEnviar = function () {
				enviarButton.disabled = !propietarioCheckbox.checked;
			};
			propietarioCheckbox.addEventListener('change', toggleEnviar);
			toggleEnviar();
		}

		if (terceroCheckbox && confidencialSection) {
			var toggleConfidencial = function () {
				confidencialSection.classList.toggle('hidden', !terceroCheckbox.checked);
			};
			terceroCheckbox.addEventListener('change', toggleConfidencial);
			toggleConfidencial();
		}
	}

	function handleProductoForm() {
		var formProducto = document.forms.FormProducto;
		var resetButton = document.getElementById('btnLimpiarProducto');

		if (formProducto && resetButton) {
			resetButton.addEventListener('click', function () {
				formProducto.reset();
			});
		}
	}

	function setupContactoForm() {
		var contactoForm = document.forms.FormContacto;
		var enviarContactoBtn = document.getElementById('btnEnviarContacto');

		if (!contactoForm) {
			return;
		}

		window.validar = function validar(event) {
			var form = event && event.target ? event.target : contactoForm;
			var correo = form.querySelector('#correo');
			var telefono = form.querySelector('#telefono');
			var emailRegex = /^[a-z][\w.-]+@\w[\w.-]+\.[\w.-]*[a-z][a-z]$/i;

			if (correo) {
				var correoValor = correo.value.trim();
				if (!emailRegex.test(correoValor)) {
					alert('Ingrese un correo electrónico válido.');
					if (event && typeof event.preventDefault === 'function') {
						event.preventDefault();
					}
					correo.focus();
					return false;
				}
			}

			if (telefono) {
				var telefonoValor = telefono.value.trim();
				if (telefonoValor.length !== 10 || isNaN(Number(telefonoValor))) {
					alert('El teléfono debe tener exactamente 10 dígitos numéricos.');
					if (event && typeof event.preventDefault === 'function') {
						event.preventDefault();
					}
					telefono.focus();
					return false;
				}
			}

			return true;
		};

		if (enviarContactoBtn) {
			enviarContactoBtn.addEventListener('click', function () {
				var form = this.form;
				var handler = form && typeof form.onsubmit === 'function' ? form.onsubmit : null;

				if (handler) {
					var pseudoEvent = {
						target: form,
						defaultPrevented: false,
						preventDefault: function () {
							this.defaultPrevented = true;
						}
					};
					var result = handler.call(form, pseudoEvent);
					if (result === false || pseudoEvent.defaultPrevented) {
						return;
					}
				}

				this.disabled = true;
				this.value = 'Enviando datos ........';
				if (form) {
					form.submit();
				}
			});
		}
	}

	function onReady() {
		handleEnvioForm();
		handleProductoForm();
		setupContactoForm();
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', onReady);
	} else {
		onReady();
	}
})();

