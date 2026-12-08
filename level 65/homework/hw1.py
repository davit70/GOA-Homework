def sp_eng(sentence):
  lower_sentence = sentence.lower()
  if "english" in lower_sentence:
    return True
  else:
    return False