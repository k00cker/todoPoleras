"use client";
import { useState } from "react";
import { uploadMultipleImages } from "@/lib/firebase/storage";
import Image from "next/image";
import { X, Upload, Plus, Minus } from "lucide-react";
import toast from "react-hot-toast";

export default function ProductoForm({
  productoInicial = null,
  onSubmit,
  loading,
}) {
  const [formData, setFormData] = useState({
    nombre: productoInicial?.nombre || "",
    descripcion: productoInicial?.descripcion || "",
    precio: productoInicial?.precio || "",
    precioAnterior: productoInicial?.precioAnterior || "",
    stock: productoInicial?.stock || "",
    categoria: productoInicial?.categoria || "",
    imagenes: productoInicial?.imagenes || [],
    tallas: productoInicial?.tallas || [],
    colores: productoInicial?.colores || [],
    caracteristicas: productoInicial?.caracteristicas || [],
  });

  const [newImages, setNewImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [newTalla, setNewTalla] = useState("");
  const [newColor, setNewColor] = useState("");
  const [newCaracteristica, setNewCaracteristica] = useState("");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    if (files.length + formData.imagenes.length + newImages.length > 5) {
      toast.error("Máximo 5 imágenes permitidas");
      return;
    }

    setNewImages((prev) => [...prev, ...files]);

    // Crear previews
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImages((prev) => [...prev, reader.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeExistingImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      imagenes: prev.imagenes.filter((_, i) => i !== index),
    }));
  };

  const removeNewImage = (index) => {
    setNewImages((prev) => prev.filter((_, i) => i !== index));
    setPreviewImages((prev) => prev.filter((_, i) => i !== index));
  };

  const addTalla = () => {
    if (newTalla.trim() && !formData.tallas.includes(newTalla.trim())) {
      setFormData((prev) => ({
        ...prev,
        tallas: [...prev.tallas, newTalla.trim()],
      }));
      setNewTalla("");
    }
  };

  const removeTalla = (index) => {
    setFormData((prev) => ({
      ...prev,
      tallas: prev.tallas.filter((_, i) => i !== index),
    }));
  };

  const addColor = () => {
    if (
      newColor.trim() &&
      !formData.colores.includes(newColor.trim().toLowerCase())
    ) {
      setFormData((prev) => ({
        ...prev,
        colores: [...prev.colores, newColor.trim().toLowerCase()],
      }));
      setNewColor("");
    }
  };

  const removeColor = (index) => {
    setFormData((prev) => ({
      ...prev,
      colores: prev.colores.filter((_, i) => i !== index),
    }));
  };

  const addCaracteristica = () => {
    if (newCaracteristica.trim()) {
      setFormData((prev) => ({
        ...prev,
        caracteristicas: [...prev.caracteristicas, newCaracteristica.trim()],
      }));
      setNewCaracteristica("");
    }
  };

  const removeCaracteristica = (index) => {
    setFormData((prev) => ({
      ...prev,
      caracteristicas: prev.caracteristicas.filter((_, i) => i !== index),
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.nombre.trim()) newErrors.nombre = "El nombre es requerido";
    if (!formData.descripcion.trim())
      newErrors.descripcion = "La descripción es requerida";
    if (!formData.precio || formData.precio <= 0)
      newErrors.precio = "El precio debe ser mayor a 0";
    if (!formData.stock || formData.stock < 0)
      newErrors.stock = "El stock no puede ser negativo";
    if (!formData.categoria.trim())
      newErrors.categoria = "La categoría es requerida";
    if (formData.imagenes.length === 0 && newImages.length === 0) {
      newErrors.imagenes = "Debes agregar al menos una imagen";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Por favor completa todos los campos requeridos");
      return;
    }

    try {
      let imagenesUrls = [...formData.imagenes];

      // Subir nuevas imágenes si hay
      if (newImages.length > 0) {
        toast.loading("Subiendo imágenes...");
        const newUrls = await uploadMultipleImages(newImages);
        imagenesUrls = [...imagenesUrls, ...newUrls];
        toast.dismiss();
      }

      const productoData = {
        ...formData,
        precio: parseFloat(formData.precio),
        precioAnterior: formData.precioAnterior
          ? parseFloat(formData.precioAnterior)
          : null,
        stock: parseInt(formData.stock),
        imagenes: imagenesUrls,
      };

      await onSubmit(productoData);
    } catch (error) {
      console.error("Error al procesar formulario:", error);
      toast.error("Error al procesar el formulario");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Información Básica */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Información Básica
        </h2>

        <div className="space-y-4">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre del Producto *
            </label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                errors.nombre ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.nombre && (
              <p className="text-red-500 text-sm mt-1">{errors.nombre}</p>
            )}
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descripción *
            </label>
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              rows={4}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                errors.descripcion ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.descripcion && (
              <p className="text-red-500 text-sm mt-1">{errors.descripcion}</p>
            )}
          </div>

          {/* Precio y Stock */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Precio *
              </label>
              <input
                type="number"
                name="precio"
                value={formData.precio}
                onChange={handleChange}
                min="0"
                step="0.01"
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                  errors.precio ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.precio && (
                <p className="text-red-500 text-sm mt-1">{errors.precio}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Precio Anterior
              </label>
              <input
                type="number"
                name="precioAnterior"
                value={formData.precioAnterior}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Stock *
              </label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                min="0"
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                  errors.stock ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.stock && (
                <p className="text-red-500 text-sm mt-1">{errors.stock}</p>
              )}
            </div>
          </div>

          {/* Categoría */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Categoría *
            </label>
            <input
              type="text"
              name="categoria"
              value={formData.categoria}
              onChange={handleChange}
              placeholder="Ej: Ropa, Electrónica, Hogar"
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                errors.categoria ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.categoria && (
              <p className="text-red-500 text-sm mt-1">{errors.categoria}</p>
            )}
          </div>
        </div>
      </div>

      {/* Imágenes */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Imágenes *</h2>

        <div className="space-y-4">
          {/* Upload */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Upload className="mx-auto text-gray-400 mb-2" size={40} />
            <label className="cursor-pointer">
              <span className="text-blue-600 hover:text-blue-700 font-medium">
                Subir imágenes
              </span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
            <p className="text-sm text-gray-500 mt-2">
              Máximo 5 imágenes (JPG, PNG)
            </p>
          </div>

          {errors.imagenes && (
            <p className="text-red-500 text-sm">{errors.imagenes}</p>
          )}

          {/* Imágenes Existentes */}
          {formData.imagenes.length > 0 && (
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">
                Imágenes actuales:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {formData.imagenes.map((imagen, index) => (
                  <div
                    key={index}
                    className="relative aspect-square rounded-lg overflow-hidden border-2 border-gray-200"
                  >
                    <Image
                      src={imagen}
                      alt={`Imagen ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="200px"
                    />
                    <button
                      type="button"
                      onClick={() => removeExistingImage(index)}
                      className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full hover:bg-red-700"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Nuevas Imágenes */}
          {previewImages.length > 0 && (
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">
                Nuevas imágenes:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {previewImages.map((preview, index) => (
                  <div
                    key={index}
                    className="relative aspect-square rounded-lg overflow-hidden border-2 border-green-300"
                  >
                    <Image
                      src={preview}
                      alt={`Preview ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="200px"
                    />
                    <button
                      type="button"
                      onClick={() => removeNewImage(index)}
                      className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full hover:bg-red-700"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Variantes */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Variantes (Opcional)
        </h2>

        <div className="space-y-6">
          {/* Tallas */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tallas
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newTalla}
                onChange={(e) => setNewTalla(e.target.value)}
                onKeyPress={(e) =>
                  e.key === "Enter" && (e.preventDefault(), addTalla())
                }
                placeholder="Ej: S, M, L, XL"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={addTalla}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
              >
                <Plus size={20} />
                Agregar
              </button>
            </div>
            {formData.tallas.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.tallas.map((talla, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full"
                  >
                    {talla}
                    <button
                      type="button"
                      onClick={() => removeTalla(index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <X size={16} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Colores */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Colores
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newColor}
                onChange={(e) => setNewColor(e.target.value)}
                onKeyPress={(e) =>
                  e.key === "Enter" && (e.preventDefault(), addColor())
                }
                placeholder="Ej: rojo, azul, negro"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={addColor}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
              >
                <Plus size={20} />
                Agregar
              </button>
            </div>
            {formData.colores.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.colores.map((color, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full capitalize"
                  >
                    {color}
                    <button
                      type="button"
                      onClick={() => removeColor(index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <X size={16} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Características */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Características (Opcional)
        </h2>

        <div>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={newCaracteristica}
              onChange={(e) => setNewCaracteristica(e.target.value)}
              onKeyPress={(e) =>
                e.key === "Enter" && (e.preventDefault(), addCaracteristica())
              }
              placeholder="Ej: 100% algodón, Lavable a máquina"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={addCaracteristica}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
              <Plus size={20} />
              Agregar
            </button>
          </div>
          {formData.caracteristicas.length > 0 && (
            <ul className="space-y-2">
              {formData.caracteristicas.map((caracteristica, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 bg-gray-50 p-3 rounded-lg"
                >
                  <span className="flex-1">{caracteristica}</span>
                  <button
                    type="button"
                    onClick={() => removeCaracteristica(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <X size={18} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <button
        type="submit"
        disabled={loading}
        className={`w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors ${
          loading ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        {loading ? "Guardando..." : "Guardar Producto"}
      </button>
    </form>
  );
}
