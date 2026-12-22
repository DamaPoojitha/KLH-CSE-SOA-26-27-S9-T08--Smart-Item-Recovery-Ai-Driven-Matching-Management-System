package com.example.demo.dto;

public class MatchResponse {

    private ItemDTO matchedItem;
    private int similarity;

    public MatchResponse(){}

    public MatchResponse(ItemDTO matchedItem, int similarity){
        this.matchedItem = matchedItem;
        this.similarity = similarity;
    }

    public ItemDTO getMatchedItem() {
        return matchedItem;
    }

    public void setMatchedItem(ItemDTO matchedItem) {
        this.matchedItem = matchedItem;
    }

    public int getSimilarity() {
        return similarity;
    }

    public void setSimilarity(int similarity) {
        this.similarity = similarity;
    }
}