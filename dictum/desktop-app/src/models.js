// Speech models. "base" ships inside the installer; "small" is downloaded the first time it is chosen.
const DTYPE = { encoder_model: 'fp32', decoder_model_merged: 'q4' };
const MODELS = {
  base: { id: 'onnx-community/whisper-base', label: 'Fast (built in)', dtype: DTYPE,
          files: { encoder: 'encoder_model.onnx', decoder: 'decoder_model_merged_q4.onnx' } },
  small: { id: 'onnx-community/whisper-small', label: 'Accurate (downloads 400 MB once)', dtype: DTYPE,
           files: { encoder: 'encoder_model.onnx', decoder: 'decoder_model_merged_q4.onnx' } },
};
module.exports = { MODELS };
