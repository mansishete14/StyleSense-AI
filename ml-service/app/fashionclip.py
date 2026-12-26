
MODEL_NAME = "hf-hub:Marqo/marqo-fashionCLIP"

OUTFIT_CATEGORIES = [
    "a person wearing a saree",
    "a person wearing a dress",
    "a person wearing a crop top and jeans",
    "a person wearing a kurti",
    "a person wearing a jumpsuit",
    "a person wearing a skirt and top",
    "a person wearing a shirt and trousers",
    "a person wearing a gown",
    "a person wearing a black printed dress",
    "a person wearing a sleeveless dress",
    "a person wearing a maxi dress",
    "a person wearing a mini dress",
    "a person wearing a midi dress",
    "a person wearing a lehenga",
    "a person wearing a hoodie and jeans"
]

COLOURS = [
    "black",
    "black and white",
    "white",
    "blue",
    "navy blue",
    "red",
    "maroon",
    "pink",
    "green",
    "yellow",
    "mustard yellow",
    "brown",
    "purple",
    "orange",
    "beige",
    "grey",
    "multicolour"
]


def load_fashion_model():

    import torch
    import open_clip

    model, _, preprocess = open_clip.create_model_and_transforms(
        MODEL_NAME
    )

    tokenizer = open_clip.get_tokenizer(MODEL_NAME)

    device = "cuda" if torch.cuda.is_available() else "cpu"

    model = model.to(device)
    model.eval()

    return {
        "model": model,
        "preprocess": preprocess,
        "tokenizer": tokenizer,
        "device": device
    }


def get_similarity_scores(image, prompts, fashion_components):

    import torch
    import torch.nn.functional as F

    model = fashion_components["model"]
    preprocess = fashion_components["preprocess"]
    tokenizer = fashion_components["tokenizer"]
    device = fashion_components["device"]

    image_tensor = preprocess(image).unsqueeze(0).to(device)
    text_tokens = tokenizer(prompts).to(device)

    with torch.no_grad():

        image_features = model.encode_image(image_tensor)
        text_features = model.encode_text(text_tokens)

        image_features = F.normalize(image_features, dim=-1)
        text_features = F.normalize(text_features, dim=-1)

        scores = (image_features @ text_features.T)[0]

    return scores


def predict_outfit(image, fashion_components):

    scores = get_similarity_scores(
        image,
        OUTFIT_CATEGORIES,
        fashion_components
    )

    top_indices = scores.argsort(descending=True)[:5]

    return [
        {
            "outfit": OUTFIT_CATEGORIES[i],
            "similarity_score": round(scores[i].item(), 4)
        }
        for i in top_indices
    ]


def predict_colour(image, fashion_components):

    prompts = [
        f"a person wearing {colour} clothing"
        for colour in COLOURS
    ]

    scores = get_similarity_scores(
        image,
        prompts,
        fashion_components
    )

    top_indices = scores.argsort(descending=True)[:3]

    return [
        {
            "colour": COLOURS[i],
            "similarity_score": round(scores[i].item(), 4)
        }
        for i in top_indices
    ]


def analyze_fashion_image(image, fashion_components):

    outfit_results = predict_outfit(
        image, fashion_components
    )

    colour_results = predict_colour(
        image, fashion_components
    )

    return {
        "outfit_predictions": outfit_results,
        "colour_predictions": colour_results
    }
